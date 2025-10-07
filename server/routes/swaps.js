const router = require('express').Router();
const Swap = require('../models/Swap');
const Skill = require('../models/Skill');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const swaps = await Swap.find({ $or: [{ requester: req.user._id }, { partner: req.user._id }] })
    .populate('skill')
    .populate('requester', 'username')
    .populate('partner', 'username')
    .sort({ createdAt: -1 });

  res.json(swaps.map(s => ({
    _id: s._id,
    skill: s.skill,
    partner: String(s.requester._id) === String(req.user._id) ? s.partner : s.requester,
    status: s.status,
  })));
});

router.post('/request', auth, async (req, res) => {
  const { skillId } = req.body;
  const skill = await Skill.findById(skillId);
  if (!skill) return res.status(404).json({ message: 'Skill not found' });
  if (String(skill.provider) === String(req.user._id)) return res.status(400).json({ message: 'Cannot request your own skill' });
  const existing = await Swap.findOne({ requester: req.user._id, partner: skill.provider, skill: skill._id, status: 'pending' });
  if (existing) return res.status(400).json({ message: 'Swap already pending' });
  const swap = await Swap.create({ requester: req.user._id, partner: skill.provider, skill: skill._id });
  res.json(swap);
});

router.post('/respond', auth, async (req, res) => {
  const { swapId, status } = req.body;
  const swap = await Swap.findById(swapId);
  if (!swap) return res.status(404).json({ message: 'Swap not found' });
  if (String(swap.partner) !== String(req.user._id)) return res.status(403).json({ message: 'Not authorized' });
  swap.status = status;
  await swap.save();
  res.json(swap);
});

module.exports = router;
