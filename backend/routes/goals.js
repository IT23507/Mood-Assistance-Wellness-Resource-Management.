const express = require('express');
const router = express.Router();
const Goal = require('../models/Goal');

// 1. CREATE GOAL
router.post('/', async (req, res) => {
  try {
    const { userId, title, targetDate, category, priority } = req.body;
    const newGoal = new Goal({ 
      userId, title, targetDate, category, priority, isCompleted: false 
    });
    await newGoal.save();
    res.status(201).json(newGoal);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

// 2. GET ARCHIVED (MUST BE TOP)
router.get('/archive/:userId', async (req, res) => {
  try {
    console.log("Archive Request for UID:", req.params.userId);
    const goals = await Goal.find({ 
      userId: req.params.userId, 
      isCompleted: true 
    }).sort({ updatedAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ error: "Archive Fetch Failed" });
  }
});

// 3. GET ACTIVE GOALS
router.get('/:userId', async (req, res) => {
  try {
    // Safety: If the userId is literally the string "archive", skip this
    if (req.params.userId === 'archive') return;

    const goals = await Goal.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ error: "Goals Fetch Failed" });
  }
});

// 4. MARK COMPLETE
router.put('/complete/:goalId', async (req, res) => {
  try {
    const goal = await Goal.findByIdAndUpdate(
      req.params.goalId, 
      { isCompleted: true }, 
      { new: true }
    );
    res.json(goal);
  } catch (err) {
    res.status(500).json({ error: "Update Failed" });
  }
});

module.exports = router;