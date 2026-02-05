const router = require('express').Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { auth } = require('../middleware/auth');

// Initialize Razorpay
// Get these from https://dashboard.razorpay.com/app/keys
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Order (Initiate transaction)
router.post('/create-order', auth, async (req, res) => {
    try {
        const { amount } = req.body; // Amount in USD/INR (frontend sends number)

        // Razorpay expects amount in paise (multiply by 100)
        // Using INR as currency
        const options = {
            amount: Math.round(amount * 100),
            currency: "INR",
            receipt: "order_" + Date.now(),
        };

        const order = await razorpay.orders.create(options);

        res.json({
            id: order.id,
            currency: order.currency,
            amount: order.amount,
            keyId: process.env.RAZORPAY_KEY_ID // Send public key to frontend
        });
    } catch (err) {
        console.error('Razorpay create order error:', err);
        res.status(500).json({ error: err.message });
    }
});

// Verify Payment (Called after successful payment on frontend)
router.post('/verify-payment', auth, async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // Payment verified!
            // Here you would typically save the transaction to your DB
            res.json({ success: true, message: "Payment verified successfully" });
        } else {
            res.status(400).json({ success: false, error: "Invalid signature" });
        }
    } catch (err) {
        console.error('Verification error:', err);
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
