const axios = require('axios');

// Adjust if your server runs on a different port
const BASE = 'http://localhost:5000/api';

// Task 10: Get all books – Using async callback function
function getAllBooksAsync(callback) {
  axios.get(`${BASE}/books`)
    .then(res => callback(null, res.data))
    .catch(err => callback(err, null));
}

// Task 11: Search by ISBN – Using Promises
function getByISBNPromise(isbn) {
  return axios.get(`${BASE}/books/isbn/${isbn}`).then(res => res.data);
}

// Task 12: Search by Author – (Promise or async/await; assignment wants 4 methods total across these tasks)
// Here we’ll use async/await:
async function getByAuthorAsync(author) {
  const res = await axios.get(`${BASE}/books/author/${encodeURIComponent(author)}`);
  return res.data;
}

// Task 13: Search by Title – async/await
async function getByTitleAsync(title) {
  const res = await axios.get(`${BASE}/books/title/${encodeURIComponent(title)}`);
  return res.data;
}

module.exports = {
  getAllBooksAsync,
  getByISBNPromise,
  getByAuthorAsync,
  getByTitleAsync
};