const express = require('express');
const router = express.Router();
const { createCoupon, getAllCoupons, validateCoupon, toggleCoupon, deleteCoupon } = require('../controllers/couponController');

router.post('/create', createCoupon);
router.get('/all', getAllCoupons);
router.post('/validate', validateCoupon);
router.put('/toggle/:id', toggleCoupon);
router.delete('/delete/:id', deleteCoupon);

module.exports = router;