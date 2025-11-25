const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    description: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    quantity: { type: Number, default: 0 },
    price: { type: Number, default: 0 },
    location: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', ItemSchema);
