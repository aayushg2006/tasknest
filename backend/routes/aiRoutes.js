const express = require("express");
const router = express.Router();
const { suggestDescription } = require("../controllers/aiController");
const protect = require("../middleware/authMiddleware");

router.post("/suggest", protect, suggestDescription);

module.exports = router;