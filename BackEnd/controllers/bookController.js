let books = require('../data/books'); // in-memory
const { upsertUserReview, deleteUserReview } = require('../models/reviewModel');

// Utility: case-insensitive partial include
function ciIncludes(haystack, needle) {
  return String(haystack).toLowerCase().includes(String(needle).toLowerCase());
}

// Task 1: GET /api/books
async function getAllBooks(req, res) {
  res.json(books);
}

// Task 2: GET /api/books/isbn/:isbn
async function getByISBN(req, res) {
  const { isbn } = req.params;
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
}

// Task 3: GET /api/books/author/:author
async function getByAuthor(req, res) {
  const { author } = req.params;
  const matches = books.filter(b => b.authors.some(a => ciIncludes(a, author)));
  res.json(matches);
}

// Task 4: GET /api/books/title/:title
async function getByTitle(req, res) {
  const { title } = req.params;
  const matches = books.filter(b => ciIncludes(b.title, title));
  res.json(matches);
}

// Task 5: GET /api/books/:isbn/reviews
async function getReviews(req, res) {
  const { isbn } = req.params;
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book.reviews || []);
}

// Task 8: POST /api/books/:isbn/reviews (add/modify own review)
async function addOrModifyReview(req, res) {
  const { isbn } = req.params;
  const { rating, comment } = req.body || {};
  if (rating == null || Number.isNaN(Number(rating))) {
    return res.status(400).json({ message: 'rating (number) is required' });
  }
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const reviews = upsertUserReview(book, {
    userId: req.user.id,
    username: req.user.username,
    rating,
    comment
  });

  res.status(201).json({ message: 'Review saved', reviews });
}

// Task 9: DELETE /api/books/:isbn/reviews (delete own review)
async function deleteOwnReview(req, res) {
  const { isbn } = req.params;
  const book = books.find(b => b.isbn === isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const removed = deleteUserReview(book, req.user.id);
  if (!removed) return res.status(404).json({ message: 'No review from this user to delete' });

  res.json({ message: 'Review deleted', reviews: book.reviews });
}

module.exports = {
  getAllBooks,
  getByISBN,
  getByAuthor,
  getByTitle,
  getReviews,
  addOrModifyReview,
  deleteOwnReview
};