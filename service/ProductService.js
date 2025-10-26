const Product = require('../models/productmodel');
const User = require('../models/usermodel');
const mongoose = require('mongoose');

class ProductService {
  static async findAll() {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "user",
            foreignField: "_id",
            as: "userDetails"
          }
        }
      ]);
      return products;
    } catch (error) {
      return { error: error.message };
    }
  }

  static async findOne(id) {
    try {
      const productWithUser = await Product.aggregate([
        { $match: { _id: new mongoose.Types.ObjectId(id) } },
        {
          $lookup: {
            from: "users",
            localField: "user",
            foreignField: "_id",
            as: "userDetails"
          }
        }
      ]);
      return productWithUser[0];
    } catch (error) {
      return { error: error.message };
    }
  }
}

module.exports = ProductService;