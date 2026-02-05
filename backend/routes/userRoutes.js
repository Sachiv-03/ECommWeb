const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { auth } = require('../middleware/auth');

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.status(201).json({
      token,
      user: { id: String(user._id), name: user.name || email.split('@')[0], email: user.email },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'User not found' });

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(400).json({ error: 'Wrong password' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({
      token,
      user: { id: String(user._id), name: user.name || email.split('@')[0], email: user.email },
    });
  } catch (err) {
    next(err);
  }
});

// Get current user (requires auth)
router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).select('name email _id');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ id: String(user._id), name: user.name, email: user.email });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
