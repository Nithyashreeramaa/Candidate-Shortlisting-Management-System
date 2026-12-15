
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const loginUserController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            const err = new Error("Email and password are required.");
            err.statusCode = 400;
            throw err;
        }

        // Find user in database
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            const err = new Error("Invalid email or password.");
            err.statusCode = 401;
            throw err;
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if (!isMatch) {
            const err = new Error("Invalid email or password.");
            err.statusCode = 401;
            throw err;
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Send response
        res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        next(err);
    }
};

module.exports = loginUserController;
