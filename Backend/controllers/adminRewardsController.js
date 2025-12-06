// controllers/adminRewardsController.js
const prisma = require("../prisma/prisma");

/**
 * Helper: delete expired offers (hard-delete).
 * Called at the beginning of request handlers to enforce automatic removal.
 */
async function deleteExpiredOffers() {
  const now = new Date();
  try {
    // remove offers whose endDate is in the past
    await prisma.provideroffer.deleteMany({
      where: {
        endDate: { lt: now },
      },
    });
  } catch (err) {
    console.error("Error deleting expired offers:", err);
  }
}

/**
 * Create an offer (offer/coupon/reward).
 * Body expected:
 * {
 *   code, description, kind: "OFFER"|"COUPON"|"REWARD",
 *   discountAmount (float, for COUPON),
 *   points (int, for REWARD),
 *   freeMonths (int, for REWARD or promotional),
 *   category (string),
 *   visibility: "PUBLIC"|"PRIVATE",
 *   targetUserId (int, if PRIVATE),
 *   startDate (ISO string, optional),
 *   endDate (ISO string)  // required
 * }
 */


const createOffer = async (req, res) => {
  await deleteExpiredOffers();

  try {
    const {
      code,
      description,
      kind,
      discountAmount,
      points,
      freeMonths,
      category,
      visibility = "PUBLIC",
      targetUserId,
      startDate,
      endDate,
      createdBy,
    } = req.body;

    if (!code || !kind || !endDate) {
      return res.status(400).json({ message: "code, kind and endDate are required." });
    }

    const data = {
      code,
      description,
      kind,
      discountAmount: discountAmount ? Number(discountAmount) : null,
      points: points ? parseInt(points, 10) : null,
      freeMonths: freeMonths ? parseInt(freeMonths, 10) : null,
      category,
      visibility,
      targetUserId:
        visibility === "PRIVATE"
          ? targetUserId
            ? parseInt(targetUserId, 10)
            : null
          : null,
      startDate: startDate ? new Date(startDate) : new Date(),
      endDate: new Date(endDate),
      createdBy: createdBy ? parseInt(createdBy, 10) : null,
    };

    if (kind === "COUPON" && (data.discountAmount === null || isNaN(data.discountAmount))) {
      return res.status(400).json({ message: "COUPON requires a valid discountAmount." });
    }

    if (kind === "REWARD" && data.points === null && data.freeMonths === null) {
      return res.status(400).json({ message: "REWARD must include points and/or freeMonths." });
    }

    // ✅ Validate targetUserId if private
    if (data.visibility === "PRIVATE" && data.targetUserId) {
      const providerExists = await prisma.serviceprovider.findUnique({
        where: { id: data.targetUserId },
      });

      if (!providerExists) {
        return res.status(400).json({ message: "Invalid targetUserId. Service provider not found." });
      }
    }

    const created = await prisma.provideroffer.create({ data });

    return res.status(201).json({ offer: created });
  } catch (err) {
    console.error("createOffer error:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

/**
 * List offers.
 * Query params:
 *  - status = active | inactive | all (default active)
 *  - visibility = PUBLIC | PRIVATE | ALL
 *  - page, perPage
 */
async function listOffers(req, res) {
  await deleteExpiredOffers();

  try {
    const { status = "active", visibility = "ALL", page = 1, perPage = 20 } = req.query;
    const now = new Date();

    const where = {};
    // Status filter
    if (status === "active") {
      where.startDate = { lte: now };
      where.endDate = { gte: now };
    } else if (status === "inactive") {
      // either not started yet OR already ended (but expired ones are already deleted)
      where.OR = [
        { startDate: { gt: now } },
        { endDate: { lt: now } }, // in practice, expired are deleted already
      ];
    }
    // Visibility
    if (visibility === "PUBLIC") where.visibility = "PUBLIC";
    else if (visibility === "PRIVATE") where.visibility = "PRIVATE";

    const skip = (Number(page) - 1) * Number(perPage);
    const offers = await prisma.provideroffer.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: Number(perPage),
      skip,
    });

    // Attach computed isActive to each result
    const offersWithStatus = offers.map((o) => {
      const isActive = new Date(o.startDate) <= now && new Date(o.endDate) >= now;
      return { ...o, isActive };
    });

    return res.json({ offers: offersWithStatus });
  } catch (err) {
    console.error("listOffers error:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
}

/**
 * Extend an offer's end date or update fields.
 * Body:
 * {
 *   endDate: ISO string (required to extend),
 *   freeMonths, points, discountAmount, description, category, visibility
 * }
 */
async function extendOffer(req, res) {
  await deleteExpiredOffers();

  try {
    const { id } = req.params;
    const updates = req.body;
    if (!updates || !updates.endDate) {
      return res.status(400).json({ message: "endDate (ISO string) is required to extend." });
    }

    const offer = await prisma.provideroffer.findUnique({ where: { id: parseInt(id, 10) } });
    if (!offer) return res.status(404).json({ message: "Offer not found." });

    const updated = await prisma.provideroffer.update({
      where: { id: parseInt(id, 10) },
      data: {
        endDate: new Date(updates.endDate),
        // optional updates
        freeMonths: typeof updates.freeMonths !== "undefined" ? updates.freeMonths : undefined,
        points: typeof updates.points !== "undefined" ? updates.points : undefined,
        discountAmount: typeof updates.discountAmount !== "undefined" ? updates.discountAmount : undefined,
        description: typeof updates.description !== "undefined" ? updates.description : undefined,
        category: typeof updates.category !== "undefined" ? updates.category : undefined,
        visibility: typeof updates.visibility !== "undefined" ? updates.visibility : undefined,
        targetUserId: typeof updates.targetUserId !== "undefined" ? updates.targetUserId : undefined,
      },
    });

    return res.json({ offer: updated });
  } catch (err) {
    console.error("extendOffer error:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
}

/**
 * Send (create) a private offer to a particular user.
 * Body: same as createOffer but will override visibility to PRIVATE and require targetUserId
 */
async function sendPrivateOffer(req, res) {
  await deleteExpiredOffers();

  try {
    const body = { ...req.body, visibility: "PRIVATE" };
    if (!body.targetUserId) {
      return res.status(400).json({ message: "targetUserId is required for private offers." });
    }
    req.body = body;
    return createOffer(req, res);
  } catch (err) {
    console.error("sendPrivateOffer error:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
}

/**
 * Delete an offer manually (admin action)
 */
async function deleteOffer(req, res) {
  await deleteExpiredOffers();

  try {
    const { id } = req.params;
    const offer = await prisma.provideroffer.findUnique({ where: { id: parseInt(id, 10) } });
    if (!offer) return res.status(404).json({ message: "Offer not found." });

    await prisma.provideroffer.delete({ where: { id: parseInt(id, 10) } });
    return res.json({ message: "Offer deleted." });
  } catch (err) {
    console.error("deleteOffer error:", err);
    return res.status(500).json({ message: "Internal server error", error: err.message });
  }
}



async function getOfferById(req, res) {
  try {
    const { id } = req.params;
    const offer = await prisma.provideroffer.findUnique({ where: { id: parseInt(id, 10) } });
    if (!offer) return res.status(404).json({ message: "Offer not found." });
    res.json({ offer });
  } catch (err) {
    console.error("getOfferById error:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
}


module.exports = {
  createOffer,
  listOffers,
  extendOffer,
  sendPrivateOffer,
  deleteOffer,
  getOfferById,
  // exported so you can schedule it with cron if you want
  deleteExpiredOffers,
};