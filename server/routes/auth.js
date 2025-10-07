const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

function sign(user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  return { token, user: user.toSafeJSON() };
}

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(400).json({ message: 'User already exists' });
    const user = new User({ username, email, passwordHash: '' });
    await user.setPassword(password);
    await user.save();
    return res.json(sign(user));
  } catch (err) {
    return res.status(500).json({ message: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await user.validatePassword(password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    return res.json(sign(user));
  } catch (err) {
    return res.status(500).json({ message: 'Login failed' });
  }
});

router.get('/me', auth, async (req, res) => {
  return res.json(req.user.toSafeJSON());
});

module.exports = router;
