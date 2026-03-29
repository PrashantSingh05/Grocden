const Product = require('../models/Product');

// ADD PRODUCT (Admin)
const addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ message: 'Product added', product });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL PRODUCTS (customer — available only, with active flash sale applied)
const getAllProducts = async (req, res) => {
  try {
    const now = new Date();
    const products = await Product.find({ isAvailable: true });
    const result = products.map(p => {
      const obj = p.toObject();
      const hasActiveSale = p.salePrice && p.saleStart && p.saleEnd
        && now >= new Date(p.saleStart) && now <= new Date(p.saleEnd);
      if (hasActiveSale) {
        obj.discountPrice = p.salePrice;
        obj.activeSale = true;
        obj.saleEndsAt = p.saleEnd;
      }
      return obj;
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET ALL PRODUCTS (admin — including unavailable)
const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find().sort({ category: 1, name: 1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET PRODUCTS BY CATEGORY
const getByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category,
      isAvailable: true
    });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({ message: 'Product updated', product });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// UPDATE STOCK (admin — inline editor)
const updateStock = async (req, res) => {
  try {
    const { stock } = req.body;
    const stockNum = Number(stock);
    const update = { stock: stockNum };

    // Auto mark unavailable when stock hits 0
    if (stockNum === 0) update.isAvailable = false;
    // Auto re-enable if restocked
    if (stockNum > 0) update.isAvailable = true;

    const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true });
    res.status(200).json({ message: 'Stock updated', product });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { addProduct, getAllProducts, getAllProductsAdmin, getByCategory, updateProduct, updateStock, deleteProduct };