const express = require('express');
const router = express.Router();
const Flow = require('../models/Flow');

// Get all flows
router.get('/', async (req, res) => {
  try {
    const flows = await Flow.find().sort({ updatedAt: -1 });
    res.json(flows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a specific flow
router.get('/:id', async (req, res) => {
  try {
    const flow = await Flow.findById(req.params.id);
    if (!flow) {
      return res.status(404).json({ message: 'Flow not found' });
    }
    res.json(flow);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new flow
router.post('/', async (req, res) => {
  try {
    const flow = new Flow(req.body);
    const savedFlow = await flow.save();
    res.status(201).json(savedFlow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a flow
router.put('/:id', async (req, res) => {
  try {
    const flow = await Flow.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    if (!flow) {
      return res.status(404).json({ message: 'Flow not found' });
    }
    res.json(flow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a flow
router.delete('/:id', async (req, res) => {
  try {
    const flow = await Flow.findByIdAndDelete(req.params.id);
    if (!flow) {
      return res.status(404).json({ message: 'Flow not found' });
    }
    res.json({ message: 'Flow deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;