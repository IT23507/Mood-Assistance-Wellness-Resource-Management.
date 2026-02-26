const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const User = require('../models/User');

// --- ADMIN FUNCTIONS ---

// Add Resource
router.post('/add', async (req, res) => {
  try {
    const newResource = new Resource(req.body);
    await newResource.save();
    res.status(201).json({ msg: "Resource Created Successfully" });
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// Edit Resource
router.put('/edit/:id', async (req, res) => {
  try {
    const updatedResource = await Resource.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    res.json({ msg: "Resource Updated Successfully", updatedResource });
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// Delete Resource
router.delete('/delete/:id', async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ msg: "Resource Deleted Successfully" });
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// Admin Get All (Includes Drafts)
router.get('/admin/all', async (req, res) => {
  try {
    const resources = await Resource.find().sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// --- STUDENT & BOOKMARK FUNCTIONS ---

// Student Get All (Filters: Status must be Published)
router.get('/all', async (req, res) => {
  try {
    const { category, language, search } = req.query;
    
    // CRITICAL: Ensure we only show Published resources to students
    let query = { status: 'Published' };

    if (category && category !== 'All' && category !== '') {
      query.category = category;
    }
    if (language && language !== 'All' && language !== '') {
      query.language = language;
    }

    if (search && search.trim() !== "") {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    const resources = await Resource.find(query).sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle Bookmark
router.post('/bookmark/:resourceId', async (req, res) => {
  try {
    const { userId } = req.body;
    const resourceId = req.params.resourceId;
    
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ msg: "User not found" });

    // Check if already bookmarked
    const isBookmarked = user.bookmarks.includes(resourceId);

    if (isBookmarked) {
      user.bookmarks = user.bookmarks.filter(id => id.toString() !== resourceId);
      await user.save();
      return res.json({ msg: "Removed from Bookmarks", bookmarked: false });
    } else {
      user.bookmarks.push(resourceId);
      await user.save();
      return res.json({ msg: "Added to Bookmarks", bookmarked: true });
    }
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// Get User Bookmarks
router.get('/bookmarks/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate('bookmarks');
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user.bookmarks || []);
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

// Record Usage/View
router.post('/view/:id', async (req, res) => {
  try {
    const { itNumber } = req.body;
    const resource = await Resource.findById(req.params.id);
    
    if (!resource) return res.status(404).json({ msg: "Resource not found" });

    resource.usageCount = (resource.usageCount || 0) + 1;
    
    // Add to viewedBy array if student ID is provided
    if (itNumber) {
      resource.viewedBy.push({ studentId: itNumber, viewedAt: new Date() });
    }

    await resource.save();
    res.json({ msg: "Usage recorded" });
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  }
});

module.exports = router;