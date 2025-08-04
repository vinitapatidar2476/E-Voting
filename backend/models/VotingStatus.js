const mongoose = require("mongoose");

const votingStatusSchema = new mongoose.Schema({
  isVotingActive: { type: Boolean, default: false },
  electionDate: { type: Date, required: true },
});

module.exports = mongoose.model("VotingStatus", votingStatusSchema);
