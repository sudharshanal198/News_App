const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  bio: String,
  skillsOffered: [{ type: String }],
  skillsWanted: [{ type: String }],
  availability: String,
  avatarUrl: String,
  stats: {
    shared: { type: Number, default: 0 },
    learned: { type: Number, default: 0 },
    pending: { type: Number, default: 0 },
  },
}, { timestamps: true });

UserSchema.methods.setPassword = async function(password) {
  this.passwordHash = await bcrypt.hash(password, 10);
};

UserSchema.methods.validatePassword = function(password) {
  return bcrypt.compare(password, this.passwordHash);
};

UserSchema.methods.toSafeJSON = function() {
  const { _id, username, email, bio, skillsOffered, skillsWanted, availability, avatarUrl, stats } = this;
  return { _id, username, email, bio, skillsOffered, skillsWanted, availability, avatarUrl, stats };
};

module.exports = mongoose.model('User', UserSchema);
