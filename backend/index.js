
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.send("Server is up and running healthy");
});

// Routes (we will connect these)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/candidates", require("./routes/candidateRoutes"));

// Global error handling
app.use(require("./middleware/errorMiddleware"));

// Port
const PORT = process.env.PORT || 3000;

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();
