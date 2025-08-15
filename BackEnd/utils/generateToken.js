const jwt = require('jsonwebtoken');

function generateToken(id) {
  const secret = process.env.JWT_SECRET || 'dev_jwt_secret';
  return jwt.sign({ id }, secret, { expiresIn: '1h' });
}

module.exports = generateToken;