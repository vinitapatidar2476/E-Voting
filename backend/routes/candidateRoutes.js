const express = require("express");
const router = express.Router();
const {
  addCandidate,
  getAllCandidates,
  getAllVoters,
} = require("../controllers/candidateController");
const verifyToken = require("../middleware/VerifyToken");
const verifyAdmin = require("../middleware/VerifyAdmin");

router.post("/add", verifyToken, verifyAdmin, addCandidate);
router.get("/", verifyToken, getAllCandidates);
router.get("/voters", verifyToken, getAllVoters);
module.exports = router;
