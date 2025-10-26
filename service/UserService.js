// Import models
const Product = require('../models/productmodel');
const User = require('../models/usermodel');
const mongoose = require('mongoose');

class UserService {
  // 🧠 Get all users with their products
  static async findAll() {
    try {
      const users = await User.aggregate([
        {
          $lookup: {
            from: "products",            // collection name in MongoDB
            localField: "_id",           // match user’s _id
            foreignField: "user",        // match with product’s 'user' field
            as: "products"               // add a new array field called 'products'
          }
        }
      ]);
      return users;
    } catch (error) {
      return { error: error.message };
    }
  }

  // 🎯 Get a single user (by id) with their products
  static async findOne(id) {
    try {
      const userWithProducts = await User.aggregate([
        { $match: { _id: new mongoose.Types.ObjectId(id) } }, // filter by specific user ID
        {
          $lookup: {
            from: "products",
            localField: "_id",
            foreignField: "user",
            as: "products"
          }
        }
      ]);
      return userWithProducts[0]; // return the single user object
    } catch (error) {
      return { error: error.message };
    }
  }
}

module.exports = UserService;