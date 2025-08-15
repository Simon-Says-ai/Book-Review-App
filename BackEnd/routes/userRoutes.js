const express = require('express');
const router = express.Router();
const { register, login, logout } = require('../controllers/userController');

router.post('/register', register); // Task 6
router.post('/login', login);       // Task 7
router.post('/logout', logout);     // optional helper for session

module.exports = router;