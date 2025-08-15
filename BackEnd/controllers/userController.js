const { createUser, findByUsername, verifyPassword } = require('../models/userModel');
const generateToken = require('../utils/generateToken');

// POST /api/users/register
async function register(req, res) {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'username and password are required' });

  try {
    const user = await createUser({ username, password });

    // Also create a session (assignment requirement)
    req.session.userId = user.id;

    // Issue JWT
    const token = generateToken(user.id);

    res.status(201).json({ user, token });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// POST /api/users/login
async function login(req, res) {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'username and password are required' });

  const user = await findByUsername(username);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await verifyPassword(user, password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  // create a session
  req.session.userId = user.id;

  // issue JWT
  const token = generateToken(user.id);

  res.json({ user: { id: user.id, username: user.username }, token });
}

// POST /api/users/logout (optional helper)
async function logout(req, res) {
  req.session.destroy(() => {
    res.json({ message: 'Logged out (session destroyed). JWT remains valid until expiry.' });
  });
}

module.exports = { register, login, logout };