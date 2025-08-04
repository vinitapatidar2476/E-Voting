const Candidate = require("../models/Candidate");
const Voter = require("../models/Voter");
const Vote = require("../models/Vote");
exports.getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find({ isApproved: true });
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch candidates" });
  }
};

exports.castVote = async (req, res) => {
  const { candidateId } = req.body;
  const voterId = req.user.id;

  try {
    const voter = await Voter.findById(voterId);
    if (voter.hasVoted) {
      return res.status(400).json({ message: "You have already voted." });
    }

    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    await Vote.create({
      voter: voterId,
      candidate: candidateId,
    });

    voter.hasVoted = true;
    await voter.save();

    res.json({ message: "Vote cast successfully" });
  } catch (err) {
    console.error("Vote error:", err);
    res.status(500).json({ message: "Vote failed" });
  }
};

exports.getVoterProfile = async (req, res) => {
  try {
    const voter = await Voter.findById(req.user.id).select("-password");

    if (!voter) {
      return res.status(404).json({ message: "Voter not found" });
    }
    res.json(voter);
  } catch (err) {
    console.error("Error in getVoterProfile:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getVoteStatus = async (req, res) => {
  const voterId = req.user.id;

  try {
    const voter = await Voter.findById(voterId);

    if (!voter) {
      return res.status(404).json({ voted: false, message: "Voter not found" });
    }

    if (voter.hasVoted) {
      return res.status(200).json({ voted: true });
    } else {
      return res.status(200).json({ voted: false });
    }
  } catch (err) {
    console.error("Vote status error:", err);
    res.status(500).json({ message: "Failed to fetch vote status" });
  }
};
exports.getVotingResults = async (req, res) => {
  try {
    const results = await Vote.aggregate([
      {
        $group: {
          _id: "$candidate",
          totalVotes: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "candidates",
          localField: "_id",
          foreignField: "_id",
          as: "candidateDetails",
        },
      },
      {
        $unwind: "$candidateDetails",
      },
      {
        $project: {
          _id: 0,
          candidateId: "$candidateDetails._id",
          name: "$candidateDetails.name",
          party: "$candidateDetails.party",
          symbol: "$candidateDetails.symbol",
          totalVotes: 1,
        },
      },
      {
        $sort: { totalVotes: -1 },
      },
    ]);
    console.log("Aggregated Results:", results);

    res.json(results);
  } catch (err) {
    console.error("Error fetching results:", err);
    res.status(500).json({ message: "Failed to fetch results" });
  }
};
