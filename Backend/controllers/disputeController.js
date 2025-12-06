const prisma = require("../prisma/prisma")

const getAllDisputesForAdmiin = async (req,res) => {
  try {
    const disputes = await prisma.dispute.findMany({include: { Client: true}});
    console.log(disputes);
    const formattedDisputes = disputes.map((dispute)=>({
      id: dispute.userId,
      name: dispute.Client.name,
      email: dispute.Client.email,
      phone: dispute.Client.phone,
      message: dispute.subject,
      date: dispute.createdAt.toLocaleDateString(),
    }))
    return res.status(200).json({ success: true, data: formattedDisputes });
  } catch (error) {
    console.error("Error fetching disputes:", error);
    return res.status(500).json({ success: false, message: "Server error. Please try again later." });
  }
}
const postDispute = async (req, res) => {
  try {
    const { subject, description } = req.body;
    const userId = req.userId; 
    if (!subject || !description) {
      return res.status(400).json({ success: false, message: "Subject and description are required." });
    }
    const newDispute = await prisma.dispute.create({
        data: {
            userId,
            subject,
            description,
        },
    });
    res.status(201).json({ success: true, message: "Dispute submitted successfully.", data: newDispute });
  } catch (error) {
    console.error("Error submitting dispute:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again later." });
  }
};

const getAllDisputesByClientId = async (req, res) => {
    try {
    const userId = req.userId;
    const disputes = await prisma.dispute.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
    });
    res.status(200).json({ success: true, data: disputes });
  } catch (error) {
    console.error("Error fetching disputes:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again later." });
}
};

module.exports = { postDispute, getAllDisputesByClientId, getAllDisputesForAdmiin };