
const prisma = require("../prisma/prisma")

// Helper: calculate offer effects
function applyOfferToPlan(plan, offer) {
  let discount = 0;
  let extraMonths = 0;
  let rewardPoints = 0;

  if (!offer) return { discount, extraMonths, rewardPoints };

  if (offer.kind === "COUPON" && offer.discountAmount) {
    discount = offer.discountAmount;
  }
  if (offer.kind === "REWARD") {
    rewardPoints = offer.points ? offer.points : 0;
    if (offer.freeMonths) extraMonths += offer.freeMonths;
  }
  if (offer.kind === "OFFER" && offer.freeMonths) {
    extraMonths += offer.freeMonths;
  }

  return { discount, extraMonths, rewardPoints };
}


//const { generateShaSignature } = require("../utils/payfortUtils");

// 1️⃣ INITIATE PAYFORT PAYMENT
// exports.initiatePayfort = async (req, res) => {
//   try {
//     const { planId, offerCode } = req.body;
//     const serviceProviderId = req.user?.id || req.body.serviceProviderId;
//     const plan = await prisma.plan.findUnique({ where: { id: parseInt(planId) } });
//     if (!plan) return res.status(404).json({ message: "Plan not found" });

//     // Apply offer logic
//     let offer = null;
//     if (offerCode) {
//       offer = await prisma.provideroffer.findUnique({ where: { code: offerCode } });
//       if (!offer) return res.status(400).json({ message: "Invalid offer code" });
//     }

//     const { discount, extraMonths, rewardPoints } = applyOfferToPlan(plan, offer);
//     const rewardDiscountSAR = rewardPoints / 10;
//     const totalPaid = Math.max(plan.price - discount - rewardDiscountSAR, 0);

//     // Create a temporary PlanHistory with PENDING status
//     const startDate = new Date();
//     const endDate = new Date(startDate);
//     endDate.setMonth(endDate.getMonth() + (plan.durationMonths + extraMonths));

//     const planHistory = await prisma.planhistory.create({
//       data: {
//         serviceProviderId,
//         planId: plan.id,
//         appliedOfferId: offer ? offer.id : null,
//         discountApplied: discount,
//         rewardPoints,
//         freeMonths: extraMonths,
//         totalPaid,
//         startDate,
//         endDate,
//         status: "CANCELED" // will activate after payment success
//       },
//     });

//     // Prepare PayFort data
//     const payfortData = {
//       command: "PURCHASE",
//       access_code: process.env.PAYFORT_ACCESS_CODE,
//       merchant_identifier: process.env.PAYFORT_MERCHANT_IDENTIFIER,
//       merchant_reference: `PLAN_${planHistory.id}_${Date.now()}`,
//       amount: totalPaid * 100, // in halalas
//       currency: "SAR",
//       language: "en",
//       customer_email: req.user?.email || "test@example.com",
//       return_url: process.env.PAYFORT_RETURN_URL,
//     };

//     const signature = generateShaSignature(payfortData, process.env.PAYFORT_SHA_REQUEST_KEY);
//     payfortData.signature = signature;

//     // Save pending transaction
//     await prisma.paymenttransaction.create({
//       data: {
//         serviceProviderId,
//         planHistoryId: planHistory.id,
//         amount: totalPaid,
//         fortRequestData: payfortData,
//         status: "PENDING",
//       },
//     });

//     res.json({
//       message: "Redirect to PayFort",
//       redirectUrl: process.env.PAYFORT_SANDBOX_URL,
//       params: payfortData,
//     });
//   } catch (err) {
//     console.error("initiatePayfort error:", err);
//     res.status(500).json({ message: "Internal server error", error: err.message });
//   }
// };

// // 2️⃣ PAYFORT CALLBACK
// exports.payfortCallback = async (req, res) => {
//   try {
//     const response = req.body;
//     const { merchant_reference, fort_id, response_code, response_message } = response;

//     const planHistoryId = parseInt(merchant_reference.split("_")[1]);
//     const transaction = await prisma.paymenttransaction.findFirst({
//       where: { planHistoryId },
//     });

//     if (!transaction) return res.status(404).json({ message: "Transaction not found" });

//     let newStatus = "FAILED";
//     if (response_code.startsWith("14")) newStatus = "SUCCESS";

//     // Update transaction
//     await prisma.paymenttransaction.update({
//       where: { id: transaction.id },
//       data: {
//         fortId: fort_id,
//         status: newStatus,
//         responseCode: response_code,
//         responseMessage: response_message,
//         fortResponseData: response,
//       },
//     });

//     // Activate plan if payment success
//     if (newStatus === "SUCCESS") {
//       await prisma.planhistory.update({
//         where: { id: planHistoryId },
//         data: { status: "ACTIVE" },
//       });
//     }

//     res.json({ message: "Callback processed", status: newStatus });
//   } catch (err) {
//     console.error("payfortCallback error:", err);
//     res.status(500).json({ message: "Internal server error", error: err.message });
//   }
// };

// Buy plan
exports.buyPlan = async (req, res) => {
  try {
    const { planId, offerCode } = req.body;
    const serviceProviderId = req.user?.id || req.body.serviceProviderId;

    if (!serviceProviderId) return res.status(400).json({ message: "Unauthorized: no serviceProviderId" });

    const plan = await prisma.plan.findUnique({ where: { id: parseInt(planId) } });
    if (!plan) return res.status(404).json({ message: "Plan not found" });

    let offer = null;
    if (offerCode) {
      offer = await prisma.provideroffer.findUnique({ where: { code: offerCode } });
      if (!offer) return res.status(400).json({ message: "Invalid offer code" });
    }

    const { discount, extraMonths, rewardPoints } = applyOfferToPlan(plan, offer);

    const rewardDiscountSAR = rewardPoints / 10;
    const totalPaid = Math.max(plan.price - discount - rewardDiscountSAR, 0);
    const totalMonths = plan.durationMonths + extraMonths;
    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + totalMonths);

    const history = await prisma.planHistory.create({
      data: {
        serviceProviderId,
        planId: plan.id,
        appliedOfferId: offer ? offer.id : null,
        discountApplied: discount,
        rewardPoints,
        freeMonths: extraMonths,
        totalPaid,
        startDate,
        endDate,
      },
      include: { plan: true, appliedOffer: true },
    });

    res.json({ message: "Plan purchased successfully", history });
  } catch (err) {
    console.error("buyPlan error:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// View current/previous plans
exports.getPlanHistory = async (req, res) => {
  try {
    console.log(req.providerId);
    const serviceProviderId =  req.providerId;
    const histories = await prisma.planHistory.findMany({
      where: { serviceProviderId: parseInt(serviceProviderId) },
      include: { plan: true, appliedOffer: true },
      orderBy: { createdAt: "desc" },
    });
    res.json({ histories });
  } catch (err) {
    console.error("getPlanHistory error:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// Cancel plan
exports.cancelPlan = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await prisma.planHistory.update({
      where: { id: parseInt(id) },
      data: { status: "CANCELED" },
    });
    res.json({ message: "Plan canceled", updated });
  } catch (err) {
    console.error("cancelPlan error:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

// Renew plan
exports.renewPlan = async (req, res) => {
  try {
    const { planId } = req.body;
    const serviceProviderId = req.user?.id || req.body.serviceProviderId;
    const plan = await prisma.plan.findUnique({ where: { id: parseInt(planId) } });

    if (!plan) return res.status(404).json({ message: "Plan not found" });

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + plan.durationMonths);

    const history = await prisma.planHistory.create({
      data: {
        serviceProviderId,
        planId,
        totalPaid: plan.price,
        startDate,
        endDate,
      },
    });

    res.json({ message: "Plan renewed successfully", history });
  } catch (err) {
    console.error("renewPlan error:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};