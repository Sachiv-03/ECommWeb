const router = require('express').Router();
const Order = require('../models/order');
const { auth } = require('../middleware/auth');

// All order routes require authentication
router.use(auth);

router.post('/', async (req, res, next) => {
  try {
    const order = await Order.create({
      ...req.body,
      userId: req.userId,
    });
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
