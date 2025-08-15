const bcrypt = require('bcryptjs');

// In-memory user store for assignment (id, username, passwordHash)
const _users = [];
let _nextId = 1;

async function createUser({ username, password }) {
  const exists = _users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) throw new Error('Username already taken');
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: String(_nextId++), username, passwordHash };
  _users.push(user);
  return { id: user.id, username: user.username };
}

async function findByUsername(username) {
  return _users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
}

async function findById(id) {
  return _users.find(u => u.id === id) || null;
}

async function verifyPassword(user, password) {
  return bcrypt.compare(password, user.passwordHash);
}

module.exports = {
  createUser,
  findByUsername,
  findById,
  verifyPassword,
  // expose for testing
  _users
};