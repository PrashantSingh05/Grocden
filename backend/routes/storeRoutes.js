const express = require('express');
const router = express.Router();
const Store = require('../models/Store');

// ADD STORE
router.post('/add', async (req, res) => {
  try {
    const store = new Store(req.body);
    await store.save();
    res.status(201).json({ message: 'Store added', store });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL STORES
router.get('/all', async (req, res) => {
  try {
    const stores = await Store.find().sort({ createdAt: -1 });
    res.status(200).json(stores);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// UPDATE STORE
router.put('/update/:id', async (req, res) => {
  try {
    const store = await Store.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ message: 'Store updated', store });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// TOGGLE ACTIVE
router.put('/toggle/:id', async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);
    store.isActive = !store.isActive;
    await store.save();
    res.status(200).json({ message: 'Updated', store });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE STORE
router.delete('/delete/:id', async (req, res) => {
  try {
    await Store.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Store deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
