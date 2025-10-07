const router = require('express').Router();
const multer = require('multer');
const auth = require('../middleware/auth');
const User = require('../models/User');

const upload = multer({ storage: multer.memoryStorage() });

router.get('/me', auth, async (req, res) => {
  res.json(req.user.toSafeJSON());
});

router.put('/me', auth, async (req, res) => {
  const { bio, skillsOffered, skillsWanted, availability, avatarUrl } = req.body;
  req.user.bio = bio;
  req.user.skillsOffered = skillsOffered || [];
  req.user.skillsWanted = skillsWanted || [];
  req.user.availability = availability;
  req.user.avatarUrl = avatarUrl;
  await req.user.save();
  res.json(req.user.toSafeJSON());
});

router.post('/avatar', auth, upload.single('avatar'), async (req, res) => {
  // For demo purposes, we do not persist files; in production store to S3 or disk.
  res.json({ ok: true, size: req.file?.size || 0 });
});

module.exports = router;
