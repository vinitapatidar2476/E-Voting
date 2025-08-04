const VotingStatus = require("../models/VotingStatus");

exports.getVotingStatus = async (req, res) => {
  try {
    let status = await VotingStatus.findOne();
    if (!status) {
      status = new VotingStatus({
        isVotingActive: false,
        electionDate: new Date(),
      });
      await status.save();
    }
    res.json(status);
  } catch (error) {
    res.status(500).json({ message: "Error fetching voting status" });
  }
};

exports.startVoting = async (req, res) => {
  try {
    let status = await VotingStatus.findOne();
    if (!status) {
      status = new VotingStatus();
    }
    status.isVotingActive = true;
    await status.save();
    res.json({ message: "Voting started" });
  } catch (error) {
    res.status(500).json({ message: "Failed to start voting" });
  }
};

exports.stopVoting = async (req, res) => {
  try {
    let status = await VotingStatus.findOne();
    if (!status) {
      status = new VotingStatus();
    }
    status.isVotingActive = false;
    await status.save();
    res.json({ message: "Voting stopped" });
  } catch (error) {
    res.status(500).json({ message: "Failed to stop voting" });
  }
};

exports.updateElectionDate = async (req, res) => {
  try {
    const { electionDate } = req.body;
    let status = await VotingStatus.findOne();
    if (!status) {
      status = new VotingStatus();
    }
    status.electionDate = new Date(electionDate);
    await status.save();
    res.json({ message: "Election date updated" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update election date" });
  }
};

exports.resetVotes = async (req, res) => {
  try {
    const Candidate = require("../models/Candidate");
    await Candidate.updateMany({}, { $set: { votes: 0 } });
    res.json({ message: "Votes reset successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to reset votes" });
  }
};
