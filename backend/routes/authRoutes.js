
const express = require("express");
const router = express.Router();

const registerUserController = require("../controllers/registerUserController");
const loginUserController = require("../controllers/loginUserController");
const createHRController = require("../controllers/createHRController");

router.post("/register", registerUserController);
router.post("/login", loginUserController);
router.post("/create-hr", createHRController);

module.exports = router;
