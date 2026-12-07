const mongoose = require('mongoose');

const weightEntrySchema = new mongoose.Schema({
  date: { type: String, required: true },
  weight: { type: Number, required: true }
}, { _id: false });

const chatMessageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'bot'], required: true },
  text: { type: String, required: true },
  time: { type: Number, default: () => Date.now() }
}, { _id: false });

const userDataSchema = new mongoose.Schema({
  accountKey: { type: String, default: 'arogya_main', unique: true, index: true },
  profile: {
    name: String,
    age: Number,
    gender: String,
    height: Number,
    weight: Number,
    activityLevel: String,
    goal: String,
    foodPreference: String,
    allergies: [String],
    dietaryRestrictions: [String],
    ingredientsAtHome: [String]
  },
  weightHistory: { type: [weightEntrySchema], default: [] },
  chatHistory: { type: [chatMessageSchema], default: [] },
  mealPlan: { type: mongoose.Schema.Types.Mixed, default: null }
}, {
  timestamps: true
});

module.exports = mongoose.model('UserData', userDataSchema);
