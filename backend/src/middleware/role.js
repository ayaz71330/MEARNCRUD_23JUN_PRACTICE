/**
 * Role-based Authorization Middleware
 * TODO: Backend developers - implement role checking
 */
const authorize = (...roles) => (req, res, next) => {
  // Placeholder: Check if req.user.role is in allowed roles
  // if (!roles.includes(req.user.role)) {
  //   return res.status(403).json({ success: false, message: 'Not authorized for this action' });
  // }
  next();
};

module.exports = { authorize };
