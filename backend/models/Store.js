const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: {
    street: String,
    city: String,
    pincode: String,
    landmark: String
  },
  lat: { type: Number, default: null },
  lng: { type: Number, default: null },
  radius: { type: Number, default: 800 }, // metres
  phone: { type: String, default: '' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Store', storeSchema);
