const express = require('express');
const router  = express.Router();
const Recipe  = require('../models/Recipe');

// GET /api/recipes?appliances=microwave,kettle&maxCost=2
router.get('/', async (req, res) => {
  try {
    const { appliances, maxCost } = req.query;

    let dbQuery = {};
    if (appliances) {
      const list = appliances.split(',');
      dbQuery.appliances = { $in: list };
    }

    let results = await Recipe.find(dbQuery).sort({ createdAt: -1 });

    if (maxCost) {
      results = results.filter((r) => r.costPerServing <= parseFloat(maxCost));
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/recipes/:id
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/recipes
router.post('/', async (req, res) => {
  try {
    const recipe = new Recipe(req.body);
    const saved  = await recipe.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/recipes/:id
router.put('/:id', async (req, res) => {
  try {
    const updated = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: 'Recipe not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/recipes/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Recipe.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Recipe not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;