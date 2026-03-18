// middlewares/auth.js
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer '))
      return res.status(401).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findByPk(decoded.id);

    if (!user || user.isDeleted)
      return res.status(401).json({ message: 'Invalid token or user deleted' });

    if (!user.isActive)
      return res.status(403).json({ message: 'User is inactive' });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized', error: err.message });
  }
};

const authorize = (roles = []) => {
  return (req, res, next) => {
    // ✅ If no roles passed → allow all authenticated users
    if (!roles.length) return next();

    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Forbidden: insufficient permissions',
      });
    }

    next();
  };
};

module.exports = { authenticate, authorize };