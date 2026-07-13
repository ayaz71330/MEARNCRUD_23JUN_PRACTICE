/**
 * Authentication Middleware
 * TODO: Backend developers - implement JWT verification
 */
const protect = (req, res, next) => {
  // Placeholder: Verify JWT token from Authorization header
  // const token = req.headers.authorization?.split(' ')[1];
  // if (!token) return res.status(401).json({ success: false, message: 'Not authorized' });
  // TODO: Verify token and attach user to req.user
  next();
};

module.exports = { protect };
