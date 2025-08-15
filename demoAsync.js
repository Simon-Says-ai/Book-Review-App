const {
  getAllBooksAsync,
  getByISBNPromise,
  getByAuthorAsync,
  getByTitleAsync
} = require('./asyncTasks');

console.log('Demo: Tasks 10–13');

getAllBooksAsync((err, data) => {
  if (err) return console.error('Task 10 error:', err.message);
  console.log('Task 10 OK: total books =', data.length);

  getByISBNPromise('9780132350884')
    .then(book => {
      console.log('Task 11 OK: found by ISBN ->', book.title);
      return getByAuthorAsync('Martin'); // "Robert C. Martin" or "Martin Kleppmann"
    })
    .then(list => {
      console.log('Task 12 OK: by author "Martin" ->', list.map(b => b.title));
      return getByTitleAsync('clean'); // Clean Code
    })
    .then(list => {
      console.log('Task 13 OK: by title "clean" ->', list.map(b => b.title));
    })
    .catch(err => console.error('Demo error:', err.message));
});