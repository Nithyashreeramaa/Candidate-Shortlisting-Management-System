
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    createCandidate,
    getCandidates,
    getCandidateById,
    updateCandidate,
    updateCandidateStatus
} = require("../controllers/candidateController");

// Authentication required for all candidate routes
router.use(authMiddleware);

// Add candidate
router.post("/", createCandidate);

// Get all candidates
router.get("/", getCandidates);

// Get candidate by ID
router.get("/:id", getCandidateById);

// Update candidate details
router.put("/:id", updateCandidate);

// Update candidate status (RECRUITER only)
router.patch(
    "/:id/status",
    roleMiddleware("RECRUITER"),
    updateCandidateStatus
);

module.exports = router;
