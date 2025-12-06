const prisma = require("../prisma/prisma");


const clientBookingPayment = async (req,res) => {
    const { bookingId } = req.body;
    try {
        await prisma.bookings.update({
            where: { id: bookingId },
            data: { status: "PAID" }
        });
        return res.status(200).json({ success: true, message: "Payment processed successfully", data: { bookingId } });

    } catch (error) {
        console.error("Payment processing error:", error);
        return res.status(500).json({ message: "Payment processing failed" });
    }
}

module.exports = { clientBookingPayment };