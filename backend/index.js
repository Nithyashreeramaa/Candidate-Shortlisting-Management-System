const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route (prevents "Cannot GET /" when visiting the base Render URL)
app.get("/", (req, res) => {
    res.send("Candidate Shortlisting Management System API is live!");
});

// Health check
app.get("/health", (req, res) => {
    res.send("Server is up and running healthy");
});

// Routes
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
