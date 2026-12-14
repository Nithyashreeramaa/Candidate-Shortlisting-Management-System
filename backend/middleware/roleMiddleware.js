
const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            // Check authentication
            if (!req.user) {
                const err = new Error("Authentication required.");
                err.statusCode = 401;
                throw err;
            }

            // Check user role
            if (!allowedRoles.includes(req.user.role)) {
                const err = new Error(
                    "Access forbidden. Insufficient permissions."
                );
                err.statusCode = 403;
                throw err;
            }

            next();

        } catch (err) {
            next(err);
        }
    };
};

module.exports = roleMiddleware;
