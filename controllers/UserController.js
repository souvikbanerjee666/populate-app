const us = require('../service/UserService');

class UserController {
  /**
   * Get all users with their products
   */
  static async index(req, res) {
    try {
      const users = await us.findAll();
      return res.status(200).json({ data: users });
    } catch (error) {
      console.error('Error in UserController.index:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  /**
   * Get details of a single user by ID
   */
  static async details(req, res) {
    try {
      const user = await us.findOne(req.params.id);
      return res.status(200).json({ info: user });
    } catch (error) {
      console.error('Error in UserController.details:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

module.exports = UserController;