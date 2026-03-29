const express = require('express');
const router = express.Router();
const { registerAdmin, loginAdmin, getDashboardStats, getAllCustomers, getAllTransactions } = require('../controllers/adminController');

router.post('/register', registerAdmin);
router.post('/login', loginAdmin);
router.get('/dashboard', getDashboardStats);
router.get('/customers', getAllCustomers);
router.get('/transactions', getAllTransactions);

module.exports = router;