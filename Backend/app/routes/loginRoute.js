const express = require("express");
const router = express.Router();
const contactController = require("../controllers/loginController");

router.post("/", contactController.submitContactForm);

module.exports = router;
