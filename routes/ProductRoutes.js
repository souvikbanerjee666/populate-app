const express = require('express');
const PC = require('../controllers/ProductController');

const router = express.Router();

// Test route
router.get('/', (req, res) => {
  res.send('<h3>Product route is testing</h3>');
});

// Fetch all products
router.get('/all', PC.list);

// Fetch single product by ID
router.get('/:id/view', PC.details);

module.exports = router;