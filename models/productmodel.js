const mongoose = require('../database/dbConnect');
const { Schema } = mongoose;

const productSchema = new Schema({
  sku: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },

  name: {
    type: String,
    required: true
  },

  details: {
    type: String
  },

  rate: {
    type: Number,
    required: true
  },

  quantity: {
    type: Number,
    required: true,
    default: 0
  },

  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;