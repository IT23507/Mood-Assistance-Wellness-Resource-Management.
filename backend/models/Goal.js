const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  targetDate: { type: Date, required: true },
  isCompleted: { type: Boolean, default: false },
  category: { 
    type: String, 
    enum: ['Physical', 'Mental', 'Academic', 'Personal'], 
    default: 'Personal' 
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High'], 
    default: 'Medium' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Goal', GoalSchema);