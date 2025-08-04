const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/VerifyToken");
const {
  getVotingStatus,
  startVoting,
  stopVoting,
  updateElectionDate,
  resetVotes,
} = require("../controllers/votingController");

router.get("/status", verifyToken, getVotingStatus);
router.post("/start", verifyToken, startVoting);
router.post("/stop", verifyToken, stopVoting);
router.post("/update-date", verifyToken, updateElectionDate);
router.post("/reset-votes", verifyToken, resetVotes);

module.exports = router;
