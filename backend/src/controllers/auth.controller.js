/**
 * Auth Controller - SKELETON ONLY
 * TODO: Backend developers - implement all controller logic
 */

// @desc    Register user
// @route   POST /api/auth/register
exports.register = async (req, res) => {
  res.status(501).json({ success: false, message: 'Not implemented - see API contract in docs/API_CONTRACT.md' });
};

// @desc    Login user
// @route   POST /api/auth/login
exports.login = async (req, res) => {
  res.status(501).json({ success: false, message: 'Not implemented - see API contract in docs/API_CONTRACT.md' });
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  res.status(501).json({ success: false, message: 'Not implemented' });
};

// @desc    Reset password
// @route   POST /api/auth/reset-password/:token
exports.resetPassword = async (req, res) => {
  res.status(501).json({ success: false, message: 'Not implemented' });
};

// @desc    Change password
// @route   PUT /api/auth/change-password
exports.changePassword = async (req, res) => {
  res.status(501).json({ success: false, message: 'Not implemented' });
};

// @desc    Get current user
// @route   GET /api/auth/me
exports.getMe = async (req, res) => {
  res.status(501).json({ success: false, message: 'Not implemented' });
};
