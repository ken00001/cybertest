const jwt = require("jsonwebtoken");

// JWT secret key (must match the one used in user_controller.js)
const secretKey = "T8@4fP!g7z1K^mW9b@uD#hV5R2tLx3Q";

/**
 * JWT Authentication Middleware for Admin Routes
 * Verifies JWT token and adds user info to request object
 */
const authenticateAdmin = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    console.log(`Auth attempt to ${req.path}:`, {
      hasAuthHeader: !!authHeader,
      authHeader: authHeader ? authHeader.substring(0, 20) + '...' : 'none'
    });

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.warn(
        `Unauthorized access attempt to ${req.path} - No token provided`
      );
      return res.status(401).json({
        success: false,
        msg: "Unauthorized access. Token required.",
        key: "unauthorized",
      });
    }

    // Extract token
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    
    console.log(`Token extracted for ${req.path}:`, token.substring(0, 20) + '...');

    // Verify token
    const decoded = jwt.verify(token, secretKey);
    console.log(`Token decoded for ${req.path}:`, decoded);

    // Add user info to request object
    req.user = {
      user_id: decoded.user_id,
      email: decoded.subject,
      user_type: decoded.user_type || 0, // Admin user type
    };

    console.log(`Authorized access to ${req.path} by user ${decoded.user_id}`);
    next();
  } catch (error) {
    console.warn(`JWT verification failed for ${req.path}:`, error.message);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        msg: "Token has expired. Please login again.",
        key: "token_expired",
      });
    } else if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        msg: "Invalid token. Please login again.",
        key: "invalid_token",
      });
    } else {
      return res.status(401).json({
        success: false,
        msg: "Authentication failed.",
        key: "auth_failed",
      });
    }
  }
};

/**
 * Optional authentication middleware
 * Checks for token but doesn't fail if not present
 * Useful for endpoints that work with or without authentication
 */
const optionalAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, secretKey);

      req.user = {
        user_id: decoded.user_id,
        email: decoded.subject,
        user_type: decoded.user_type || 0,
      };
    }

    next();
  } catch (error) {
    // Continue without authentication for optional auth
    next();
  }
};

module.exports = {
  authenticateAdmin,
  optionalAuth,
};
