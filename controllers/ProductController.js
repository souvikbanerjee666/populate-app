const PS = require('../service/ProductService');

class ProductController {
  static async list(req, res) {
    const products = await PS.findAll();
    res.status(200).json({ data: products });
  }

  static async details(req, res) {
    const product = await PS.findOne(req.params.id);
    res.status(200).json({ info: product });
  }
}

module.exports = ProductController;