const express = require('express');
const Portfolio = require('../models/Portfolio');

const router = express.Router();

// GET /api/portfolio — Get all active portfolio items
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { isActive: true };
    if (category && category !== 'all') {
      filter.category = category;
    }
    const portfolio = await Portfolio.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/portfolio/featured — Get featured projects
router.get('/featured', async (req, res) => {
  try {
    const portfolio = await Portfolio.find({ isActive: true, featured: true }).sort({ order: 1 }).limit(6);
    res.json({ success: true, data: portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/portfolio/:id — Get single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Portfolio.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/portfolio — Create project (admin)
router.post('/', async (req, res) => {
  try {
    const project = new Portfolio(req.body);
    await project.save();
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
