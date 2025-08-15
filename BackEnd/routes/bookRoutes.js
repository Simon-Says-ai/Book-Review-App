const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getByISBN,
  getByAuthor,
  getByTitle,
  getReviews,
  addOrModifyReview,
  deleteOwnReview
} = require('../controllers/bookController');
const { protect } = require('../middleware/authMiddleware');

// Public (General Users) — Tasks 1–5
router.get('/', getAllBooks);                           // Task 1
router.get('/isbn/:isbn', getByISBN);                   // Task 2
router.get('/author/:author', getByAuthor);             // Task 3
router.get('/title/:title', getByTitle);                // Task 4
router.get('/:isbn/reviews', getReviews);               // Task 5

// Protected (Registered Users) — Tasks 8–9
router.post('/:isbn/reviews', protect, addOrModifyReview); // Task 8
router.delete('/:isbn/reviews', protect, deleteOwnReview); // Task 9

module.exports = router;