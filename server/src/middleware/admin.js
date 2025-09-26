// Admin role verification middleware
const adminMiddleware = (req, res, next) => {
  try {
    // Check if user exists and has admin role
    if (!req.user || req.user.user_metadata.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied. Admin privileges required.' 
      });
    }
    
    // If user is admin, continue
    next();
  } catch (error) {
    console.error('Admin middleware error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error during authorization check' 
    });
  }
};

module.exports = adminMiddleware;
