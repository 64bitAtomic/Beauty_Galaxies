// controllers/reviews.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// helpers
const clamp = (n, a=1, b=5) => Math.max(a, Math.min(b, n));

/**
 * POST /api/reviews
 * body: { serviceProviderPageId, bookingId?, rating, title?, comment }
 * user from auth middleware: req.user { id, name }
 */
exports.createReview = async (req, res) => {
  try {
    const userId = req.user.id;
    let { serviceProviderPageId, bookingId, rating, title, comment } = req.body;

    rating = clamp(Number(rating || 5));
    comment = String(comment || '').trim();
    if (!comment || comment.length < 5) return res.status(400).json({ error: 'Comment too short' });
    if (comment.length > 2000) return res.status(400).json({ error: 'Comment too long' });

    const charCount = comment.length;

    // verify booking if provided
    let isVerified = false;
    if (bookingId) {
      const booking = await prisma.bookings.findUnique({
        where: { id: Number(bookingId) }
      });
      if (booking && booking.clientId === userId && booking.status === 'PAID' || booking.status === 'CONFIRMED') {
        isVerified = true;
      }
    }

    // create review
    const review = await prisma.review.create({
      data: {
        serviceProviderPageId: Number(serviceProviderPageId),
        bookingId: bookingId ? Number(bookingId) : null,
        userId,
        rating,
        title,
        comment,
        charCount,
        isVerified
      },
      include: { user: true }
    });

    // update service provider summary (atomic-ish)
    const sp = await prisma.serviceproviderprofilepage.findUnique({ where: { id: Number(serviceProviderPageId) } });
    if (sp) {
      const newTotal = (sp.totalReviews || 0) + 1;
      const oldAvg = sp.avgRating || 0;
      const newAvg = ((oldAvg * (newTotal - 1)) + rating) / newTotal;
      await prisma.serviceproviderprofilepage.update({
        where: { id: Number(serviceProviderPageId) },
        data: { avgRating: newAvg, totalReviews: newTotal }
      });
    }

    return res.json({ review });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};


/**
 * GET /api/reviews
 * query: serviceProviderPageId, sort=recent|top|low, rating (optional), page, limit
 */
exports.listReviews = async (req, res) => {
  try {
    const { serviceProviderPageId, sort='recent', rating, page=1, limit=10 } = req.query;
    if (!serviceProviderPageId) return res.status(400).json({ error: 'serviceProviderPageId required' });

    const where = {
      serviceProviderPageId: Number(serviceProviderPageId)
    };
    if (rating) where.rating = Number(rating);

    let orderBy = { createdAt: 'desc' };
    if (sort === 'top') orderBy = { helpfulCount: 'desc' };
    if (sort === 'low') orderBy = { rating: 'asc' };

    const reviews = await prisma.review.findMany({
      where,
      orderBy,
      include: { user: true },
      skip: (Number(page)-1) * Number(limit),
      take: Number(limit)
    });

    // rating distribution
    const counts = await prisma.$queryRaw`
      SELECT rating, COUNT(*) as count FROM review WHERE serviceProviderPageId = ${Number(serviceProviderPageId)} GROUP BY rating
    `;
    const distribution = { '5':0,'4':0,'3':0,'2':0,'1':0 };
    counts.forEach(r => distribution[String(r.rating)] = Number(r.count));

    return res.json({ reviews, distribution });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};


/**
 * POST /api/reviews/:id/helpful
 * body: { isHelpful: true|false }
 */
exports.markHelpful = async (req, res) => {
  try {
    const userId = req.user.id;
    const reviewId = Number(req.params.id);
    const { isHelpful } = req.body;

    if (typeof isHelpful !== 'boolean') return res.status(400).json({ error: 'isHelpful boolean required' });

    // upsert vote (one per user)
    const existing = await prisma.reviewHelpful.findUnique({
      where: { reviewId_userId: { reviewId, userId } }
    });

    if (existing) {
      if (existing.isHelpful === isHelpful) {
        // same vote -> remove it (toggle)
        await prisma.reviewHelpful.delete({ where: { id: existing.id } });
        // decrement counters
        await prisma.review.update({
          where: { id: reviewId },
          data: isHelpful ? { helpfulCount: { decrement: 1 } } : { notHelpfulCount: { decrement: 1 } }
        });
        return res.json({ ok: true, action: 'removed' });
      } else {
        // flip vote
        await prisma.reviewHelpful.update({
          where: { id: existing.id },
          data: { isHelpful }
        });
        // update counters accordingly
        await prisma.$transaction([
          prisma.review.update({ where: { id: reviewId }, data: isHelpful ? { helpfulCount: { increment: 1 } } : { notHelpfulCount: { increment: 1 } } }),
          prisma.review.update({ where: { id: reviewId }, data: isHelpful ? { notHelpfulCount: { decrement: 1 } } : { helpfulCount: { decrement: 1 } } }),
        ]);
        return res.json({ ok: true, action: 'flipped' });
      }
    } else {
      // create
      await prisma.reviewHelpful.create({
        data: { reviewId, userId, isHelpful }
      });
      await prisma.review.update({
        where: { id: reviewId },
        data: isHelpful ? { helpfulCount: { increment: 1 } } : { notHelpfulCount: { increment: 1 } }
      });
      return res.json({ ok: true, action: 'created' });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};


/**
 * GET /api/services/:id/rating-summary
 */
exports.ratingSummary = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const sp = await prisma.serviceproviderprofilepage.findUnique({ where: { id } });
    if (!sp) return res.status(404).json({ error: 'not found' });

    // Distribution
    const counts = await prisma.$queryRaw`
      SELECT rating, COUNT(*) as count FROM review WHERE serviceProviderPageId = ${id} GROUP BY rating
    `;
    const distribution = { '5':0,'4':0,'3':0,'2':0,'1':0 };
    counts.forEach(r => distribution[String(r.rating)] = Number(r.count));

    return res.json({
      avgRating: sp.avgRating || 0,
      totalReviews: sp.totalReviews || 0,
      distribution
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};
