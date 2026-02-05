const router = require('express').Router();
const Order = require('../models/order');
const { auth } = require('../middleware/auth');

// All order routes require authentication
router.use(auth);

const { sendOrderConfirmation } = require('../services/emailService');
const User = require('../models/user');

router.post('/', async (req, res, next) => {
  try {
    const order = await Order.create({
      ...req.body,
      userId: req.userId,
    });

    // Populate product details for the email (name is needed)
    // And get user email
    const populatedOrder = await order.populate('products.productId');
    const user = await User.findById(req.userId);

    // Send email asynchronously (don't wait for it to block response)
    if (user && user.email) {
      sendOrderConfirmation(user.email, populatedOrder).catch(err =>
        console.error("Failed to send email for order " + order._id, err)
      );
    }

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.userId });
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
