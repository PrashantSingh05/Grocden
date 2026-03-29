const express = require('express');
const router = express.Router();
const {
  signupCustomer, loginCustomer, updateCustomer,
  addAddress, deleteAddress, getCustomer, creditWallet
} = require('../controllers/customerController');

router.post('/signup', signupCustomer);
router.post('/login', loginCustomer);
router.get('/profile/:id', getCustomer);
router.put('/update/:id', updateCustomer);
router.post('/address/add/:id', addAddress);
router.delete('/address/:id/:index', deleteAddress);
router.put('/wallet/credit/:id', creditWallet);

module.exports = router;