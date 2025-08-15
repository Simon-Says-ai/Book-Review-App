const jwt = require('jsonwebtoken');
const { findById } = require('../models/userModel');

async function protect(req, res, next) {
  // Require JWT (more portable than session; assignment wants both available)
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.split(' ')[1] : null;

  if (!token) {
    return res.status(401).json({ message: 'Not authorized: missing Bearer token' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_jwt_secret');
    const user = await findById(String(decoded.id));
    if (!user) return res.status(401).json({ message: 'Not authorized: user not found' });
    req.user = { id: user.id, username: user.username };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized: invalid/expired token' });
  }
}

module.exports = { protect };