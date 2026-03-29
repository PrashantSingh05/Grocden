const express = require('express');
const router = express.Router();
const {
  placeOrder,
  getAllOrders,
  getCustomerOrders,
  updateOrderStatus,
  cancelOrder,
  partnerUpdateStatus
} = require('../controllers/orderController');

router.post('/place', placeOrder);
router.get('/all', getAllOrders);
router.get('/customer/:customerId', getCustomerOrders);
router.put('/status/:id', updateOrderStatus);
router.put('/cancel/:id', cancelOrder);
router.put('/partner-update/:id', partnerUpdateStatus);

module.exports = router;