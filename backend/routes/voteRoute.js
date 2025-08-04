const express = require("express");
const {
  getCandidates,
  castVote,
  getVoterProfile,
  getVoteStatus,
  getVotingResults,
} = require("../controllers/voteControllers");

const verifyToken = require("../middleware/VerifyToken");
const verifyAdmin = require("../middleware/VerifyAdmin");
const router = express.Router();

router.get("/candidates", verifyToken, getCandidates);
router.post("/cast", verifyToken, castVote);
router.get("/status", verifyToken, getVoteStatus);
router.get("/profile", verifyToken, getVoterProfile);
router.get("/results", getVotingResults);
module.exports = router;
