const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const { Server } = require('socket.io');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const skillRoutes = require('./routes/skills');
const swapRoutes = require('./routes/swaps');
const messageRoutes = require('./routes/messages');
const userRoutes = require('./routes/users');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
  path: '/socket.io',
});

// Socket.io: allow clients to register their userId and route direct messages
io.use((socket, next) => {
  // TODO: verify socket.handshake.auth.token if needed
  next();
});

io.on('connection', (socket) => {
  socket.on('register', (userId) => {
    if (userId) socket.join(String(userId));
  });
  socket.on('message', (payload) => {
    const { to, text } = payload || {};
    if (!to || !text) return;
    io.to(String(to)).emit('message', { ...payload, at: new Date().toISOString() });
  });
});

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/swaps', swapRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/users', userRoutes);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI).then(() => {
  console.log('MongoDB connected');
  server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}).catch((err) => {
  console.error('MongoDB connection error', err);
  process.exit(1);
});
