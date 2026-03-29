const Customer = require('../models/Customer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// SIGNUP
const signupCustomer = async (req, res) => {
  try {
    const { name, email, phone, password, address } = req.body;

    const existing = await Customer.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const customer = new Customer({
      name, email, phone,
      password: hashedPassword,
      address
    });

    await customer.save();

    const token = jwt.sign({ id: customer._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Account created successfully',
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        savedAddresses: customer.savedAddresses
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// LOGIN
const loginCustomer = async (req, res) => {
  try {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ email });
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: customer._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      message: 'Login successful',
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        savedAddresses: customer.savedAddresses
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE PROFILE
const updateCustomer = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { name, phone, address },
      { new: true, select: '-password' }
    );
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.status(200).json({ message: 'Profile updated', customer });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// ADD SAVED ADDRESS
const addAddress = async (req, res) => {
  try {
    const { label, street, city, pincode, landmark } = req.body;
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { $push: { savedAddresses: { label, street, city, pincode, landmark } } },
      { new: true, select: '-password' }
    );
    res.status(200).json({ message: 'Address added', savedAddresses: customer.savedAddresses });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE SAVED ADDRESS
const deleteAddress = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    customer.savedAddresses.splice(Number(req.params.index), 1);
    await customer.save();
    res.status(200).json({ message: 'Address deleted', savedAddresses: customer.savedAddresses });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET CUSTOMER PROFILE
const getCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id).select('-password');
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// CREDIT WALLET (Admin)
const creditWallet = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ message: 'Invalid amount' });
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { $inc: { walletBalance: Number(amount) } },
      { new: true, select: '-password' }
    );
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.status(200).json({ message: `₹${amount} credited to wallet`, walletBalance: customer.walletBalance });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { signupCustomer, loginCustomer, updateCustomer, addAddress, deleteAddress, getCustomer, creditWallet };