const router = require('express').Router();
const Message = require('../models/Message');
const auth = require('../middleware/auth');

router.get('/conversations', auth, async (req, res) => {
  const peerIds = await Message.aggregate([
    { $match: { $or: [ { from: req.user._id }, { to: req.user._id } ] } },
    { $project: { peer: { $cond: [ { $eq: ['$from', req.user._id] }, '$to', '$from' ] } } },
    { $group: { _id: '$peer' } },
  ]);

  // Fallback: return last 10 unique peers from messages
  const ids = peerIds.map(p => p._id);
  res.json(ids.map(id => ({ _id: id, username: `User ${String(id).slice(-4)}` })));
});

router.get('/thread/:peerId', auth, async (req, res) => {
  const { peerId } = req.params;
  const messages = await Message.find({
    $or: [
      { from: req.user._id, to: peerId },
      { from: peerId, to: req.user._id },
    ]
  }).sort({ createdAt: 1 });
  res.json(messages.map(m => ({ text: m.text, isMine: String(m.from) === String(req.user._id) })));
});

router.post('/send', auth, async (req, res) => {
  const { peerId, text } = req.body;
  const m = await Message.create({ from: req.user._id, to: peerId, text });
  res.json({ ok: true, id: m._id });
});

module.exports = router;
