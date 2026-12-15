
const User = require("../models/user");
const bcrypt = require("bcryptjs");

const registerUserController = async (req, res, next) => {
    try {
        console.log("Request body:", req.body);
        const { name, email, password } = req.body;

        // Check required fields
        if (!name || !email || !password) {
            const err = new Error("All fields are required.");
            err.statusCode = 400;
            throw err;
        }

        // Check password length
        if (password.length < 6) {
            const err = new Error("Password must be at least 6 characters.");
            err.statusCode = 400;
            throw err;
        }

        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            const err = new Error("Invalid email format.");
            err.statusCode = 400;
            throw err;
        }

        // Check whether email already exists
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            const err = new Error("Email already registered.");
            err.statusCode = 409;
            throw err;
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create recruiter account
        const user = await User.create({
            name,
            email,
            passwordHash,
            role: "RECRUITER"
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully.",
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

module.exports = registerUserController;
