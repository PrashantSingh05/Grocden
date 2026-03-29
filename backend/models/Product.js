const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  discountPrice: Number,
  category: { type: String, required: true },
  stock: { type: Number, default: 0 },
  unit: { type: String, default: 'kg' },
  image: String,
  isAvailable: { type: Boolean, default: true },
  salePrice: { type: Number, default: null },
  saleStart: { type: Date, default: null },
  saleEnd: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);