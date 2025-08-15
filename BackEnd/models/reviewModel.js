function upsertUserReview(book, { userId, username, rating, comment }) {
  const idx = book.reviews.findIndex(r => r.userId === userId);
  const payload = {
    userId,
    username,
    rating: Number(rating),
    comment: String(comment || ''),
    updatedAt: new Date().toISOString()
  };

  if (idx >= 0) {
    book.reviews[idx] = { ...book.reviews[idx], ...payload };
  } else {
    book.reviews.push(payload);
  }
  return book.reviews;
}

function deleteUserReview(book, userId) {
  const before = book.reviews.length;
  book.reviews = book.reviews.filter(r => r.userId !== userId);
  return book.reviews.length < before;
}

module.exports = { upsertUserReview, deleteUserReview };