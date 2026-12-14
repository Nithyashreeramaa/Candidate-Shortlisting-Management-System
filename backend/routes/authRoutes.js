
const express = require("express");
const router = express.Router();

const registerUserController = require("../controllers/registerUserController");
const loginUserController = require("../controllers/loginUserController");

// User registration
router.post("/register", registerUserController);

// User login
router.post("/login", loginUserController);

module.exports = router;
