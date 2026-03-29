const express = require('express');
const router = express.Router();
const {
  addProduct,
  getAllProducts,
  getAllProductsAdmin,
  getByCategory,
  updateProduct,
  updateStock,
  deleteProduct
} = require('../controllers/productController');

router.post('/add', addProduct);
router.get('/all', getAllProducts);
router.get('/admin/all', getAllProductsAdmin);
router.get('/category/:category', getByCategory);
router.put('/update/:id', updateProduct);
router.put('/stock/:id', updateStock);
router.delete('/delete/:id', deleteProduct);

module.exports = router;