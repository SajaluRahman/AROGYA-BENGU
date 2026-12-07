require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || '';

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Root endpoint for Render health check / info
app.get('/', (req, res) => {
  res.json({
    ok: true,
    service: 'Arogya API',
    health: '/api/health'
  });
});

// API Routes
app.use('/api', apiRoutes);

// Connect to MongoDB (gracefully handles placeholder URI until updated in Render/env)
async function connectDB() {
  if (!MONGODB_URI || MONGODB_URI.includes('<username>') || MONGODB_URI.includes('<cluster>')) {
    console.warn('[Arogya] MONGODB_URI is not configured yet. Set MONGODB_URI in .env or Render Environment Variables.');
    return;
  }
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[Arogya] Connected to MongoDB');
  } catch (err) {
    console.error('[Arogya] MongoDB connection error:', err.message);
  }
}

app.listen(PORT, () => {
  console.log(`[Arogya] API server running on port ${PORT}`);
  connectDB();
});
