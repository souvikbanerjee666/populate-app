const express = require('express');
const UC = require('../controllers/UserController');

const router = express.Router();

// Test route
router.get('/', (req, res) => {
  res.send('<h3>User route is testing</h3>');
});

// Fetch all users
router.get('/all', UC.index);

// Fetch single user by ID
router.get('/:id/view', UC.details);

// Add a new user
// router.post('/add', UC.addSubmit);

// Update an existing user
// router.put('/:id/update', UC.update);

module.exports = router;