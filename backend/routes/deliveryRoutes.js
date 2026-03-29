const express = require('express');
const router = express.Router();
const DeliveryStaff = require('../models/DeliveryStaff');
const Order = require('../models/Order');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ADD STAFF
router.post('/add', async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const staff = new DeliveryStaff({ name, phone, email, password: hashed });
    await staff.save();
    res.status(201).json({ message: 'Delivery staff added', staff });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    const staff = await DeliveryStaff.findOne({ phone });
    if (!staff) return res.status(404).json({ message: 'Partner not found' });

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

    const token = jwt.sign({ id: staff._id, role: 'delivery' }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      message: 'Login successful',
      token,
      partner: {
        id: staff._id,
        name: staff.name,
        phone: staff.phone,
        email: staff.email,
        isAvailable: staff.isAvailable,
        totalDeliveries: staff.totalDeliveries
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET PARTNER PROFILE WITH CURRENT ORDER
router.get('/me/:id', async (req, res) => {
  try {
    const staff = await DeliveryStaff.findById(req.params.id)
      .select('-password')
      .populate({
        path: 'currentOrder',
        populate: [
          { path: 'customer', select: 'name phone address' },
          { path: 'items.product', select: 'name unit' }
        ]
      });
    if (!staff) return res.status(404).json({ message: 'Partner not found' });
    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL ORDERS ASSIGNED TO THIS PARTNER (history)
router.get('/my-orders/:id', async (req, res) => {
  try {
    const orders = await Order.find({ deliveryStaff: req.params.id })
      .populate('customer', 'name phone')
      .populate('items.product', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET ALL STAFF
router.get('/all', async (req, res) => {
  try {
    const staff = await DeliveryStaff.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// TOGGLE AVAILABILITY
router.put('/toggle/:id', async (req, res) => {
  try {
    const staff = await DeliveryStaff.findById(req.params.id);
    staff.isAvailable = !staff.isAvailable;
    await staff.save();
    res.status(200).json({ message: 'Updated', staff });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE STAFF
router.delete('/delete/:id', async (req, res) => {
  try {
    await DeliveryStaff.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Staff deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;