const router = require('express').Router();
const Skill = require('../models/Skill');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  const { q, category } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  const skills = await Skill.find(filter).populate('provider', 'username');
  res.json(skills.map(s => ({
    _id: s._id,
    title: s.title,
    description: s.description,
    category: s.category,
    swapFor: s.swapFor,
    provider: s.provider,
  })));
});

router.post('/', auth, async (req, res) => {
  const { title, description, category, swapFor } = req.body;
  const skill = await Skill.create({ title, description, category, swapFor, provider: req.user._id });
  res.json(skill);
});

module.exports = router;
