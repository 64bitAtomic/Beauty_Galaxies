const prisma = require("../prisma/prisma")

// Create Offer

exports.createOffer = async (req, res) => {
    try {
        const providerId = req.providerId;
        const { title, description, rewardType, discountType, discountValue, minBookingAmount, startDate, endDate } = req.body;
        console.log("Received data:", req.body);

        const newOffer = await prisma.serviceReward.create({
            data: {
                providerId,
                title,
                description,
                rewardType,
                discountType,
                discountValue: parseFloat(discountValue),
                minBookingAmount: rewardType === 'LIMIT' ? parseFloat(minBookingAmount) : null,
                startDate: rewardType === 'SEASONAL' ? new Date(startDate) : null,
                endDate: rewardType === 'SEASONAL' ? new Date(endDate) : null
            }
        });

        res.status(201).json({ success: true, offer: newOffer });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Get All Offers of Logged-in Provider
exports.getMyOffers = async (req, res) => {
    try {
        const providerId = req.providerId;
        const offers = await prisma.serviceReward.findMany({ where: { providerId } });
        res.status(200).json({ success: true, offers });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};




exports.updateOffer = async (req, res) => {
  try {
    const { id } = req.params;
    const providerId = req.providerId;
    const {
      title,
      description,
      rewardType,
      discountType,
      discountValue,
      minBookingAmount,
      startDate,
      endDate,
    } = req.body;

    // ✅ Convert string numbers to proper types or nulls
    const parsedDiscount = discountValue ? parseFloat(discountValue) : 0;
    const parsedMinBooking =
      rewardType === "LIMIT" && minBookingAmount
        ? parseFloat(minBookingAmount)
        : null;

    const updateData = {
      title,
      description,
      rewardType,
      discountType,
      discountValue: parsedDiscount,
      minBookingAmount: parsedMinBooking,
      startDate: rewardType === "SEASONAL" ? new Date(startDate) : null,
      endDate: rewardType === "SEASONAL" ? new Date(endDate) : null,
    };

    const offer = await prisma.serviceReward.updateMany({
      where: { id: parseInt(id), providerId },
      data: updateData,
    });

    if (offer.count === 0)
      return res
        .status(404)
        .json({ success: false, message: "Offer not found" });

    res.status(200).json({ success: true, message: "Offer updated" });
  } catch (err) {
    console.error("Error updating offer:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


// Toggle Active/Inactive
exports.toggleOffer = async (req, res) => {
    try {
        const { id } = req.params;
        const providerId = req.providerId;

        const offer = await prisma.serviceReward.findFirst({ where: { id: parseInt(id), providerId } });
        if (!offer) return res.status(404).json({ success: false, message: "Offer not found" });

        const updatedOffer = await prisma.serviceReward.update({
            where: { id: offer.id },
            data: { isActive: !offer.isActive }
        });

        res.status(200).json({ success: true, offer: updatedOffer });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// Delete Offer
exports.deleteOffer = async (req, res) => {
    try {
        const { id } = req.params;
        const providerId = req.providerId;

        const offer = await prisma.serviceReward.deleteMany({ where: { id: parseInt(id), providerId } });
        if (offer.count === 0) return res.status(404).json({ success: false, message: "Offer not found" });

        res.status(200).json({ success: true, message: "Offer deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};