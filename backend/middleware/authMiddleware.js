
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authMiddleware = async (req, res, next) => {
    try {
        // Get token from request header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            const err = new Error("Access denied. No token provided.");
            err.statusCode = 401;
            throw err;
        }

        // Extract token
        const token = authHeader.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user in database
        const user = await User.findById(decoded.id).select("-passwordHash");

        if (!user) {
            const err = new Error("User not found.");
            err.statusCode = 401;
            throw err;
        }

        // Attach user details to request
        req.user = user;

        next();

    } catch (err) {
        if (!err.statusCode) {
            err.statusCode = 401;
        }
        next(err);
    }
};

module.exports = authMiddleware;
