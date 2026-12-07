const express = require('express');
const mongoose = require('mongoose');
const UserData = require('../models/UserData');

const router = express.Router();
const ACCOUNT_KEY = 'arogya_main';

// Middleware to ensure MongoDB is connected before DB operations
const requireDb = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      ok: false,
      error: 'Database not connected. Update MONGODB_URI in backend/.env or Render Environment Variables.'
    });
  }
  next();
};

// GET /api/health – Server & DB status
router.get('/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    ok: true,
    service: 'Arogya API',
    dbStatus: states[mongoose.connection.readyState] || 'unknown'
  });
});

// GET /api/data – Fetch all stored data from MongoDB
router.get('/data', requireDb, async (req, res) => {
  try {
    const doc = await UserData.findOne({ accountKey: ACCOUNT_KEY }).lean();
    res.json({ ok: true, data: doc || null });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// DELETE /api/data – Delete all stored data from MongoDB
router.delete('/data', requireDb, async (req, res) => {
  try {
    await UserData.deleteOne({ accountKey: ACCOUNT_KEY });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// GET /api/profile – Get health profile
router.get('/profile', requireDb, async (req, res) => {
  try {
    const doc = await UserData.findOne({ accountKey: ACCOUNT_KEY }).lean();
    res.json({ ok: true, profile: doc?.profile || null });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// PUT /api/profile – Create or update health profile
router.put('/profile', requireDb, async (req, res) => {
  try {
    const doc = await UserData.findOneAndUpdate(
      { accountKey: ACCOUNT_KEY },
      { $set: { profile: req.body } },
      { new: true, upsert: true, runValidators: true }
    );
    res.json({ ok: true, profile: doc.profile });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

// GET /api/weight – Get weight history
router.get('/weight', requireDb, async (req, res) => {
  try {
    const doc = await UserData.findOne({ accountKey: ACCOUNT_KEY }).lean();
    res.json({ ok: true, weightHistory: doc ? doc.weightHistory : [] });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// POST /api/weight – Append a weight entry
router.post('/weight', requireDb, async (req, res) => {
  try {
    const { date, weight } = req.body;
    if (!date || typeof weight !== 'number') {
      return res.status(400).json({ ok: false, error: 'Valid date and numeric weight are required' });
    }
    const doc = await UserData.findOneAndUpdate(
      { accountKey: ACCOUNT_KEY },
      { $push: { weightHistory: { date, weight } } },
      { new: true, upsert: true }
    );
    res.status(201).json({ ok: true, weightHistory: doc.weightHistory });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// PUT /api/chat – Save chat history
router.put('/chat', requireDb, async (req, res) => {
  try {
    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const doc = await UserData.findOneAndUpdate(
      { accountKey: ACCOUNT_KEY },
      { $set: { chatHistory: messages } },
      { new: true, upsert: true }
    );
    res.json({ ok: true, chatHistory: doc.chatHistory });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// DELETE /api/chat – Clear chat history
router.delete('/chat', requireDb, async (req, res) => {
  try {
    await UserData.findOneAndUpdate(
      { accountKey: ACCOUNT_KEY },
      { $set: { chatHistory: [] } }
    );
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// PUT /api/meals – Save daily meal plan
router.put('/meals', requireDb, async (req, res) => {
  try {
    const doc = await UserData.findOneAndUpdate(
      { accountKey: ACCOUNT_KEY },
      { $set: { mealPlan: req.body } },
      { new: true, upsert: true }
    );
    res.json({ ok: true, mealPlan: doc.mealPlan });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

module.exports = router;
