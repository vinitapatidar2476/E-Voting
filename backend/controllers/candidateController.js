const Candidate = require("../models/Candidate");
const Voter = require("../models/Voter");
exports.addCandidate = async (req, res) => {
  try {
    const { name, party, symbol } = req.body;
    const newCandidate = new Candidate({ name, party, symbol });
    await newCandidate.save();
    res.status(201).json({ message: "Candidate added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to add candidate" });
  }
};

exports.getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: "Error fetching candidates" });
  }
};
exports.getAllVoters = async (req, res) => {
  try {
    const voters = await Voter.find().select("-password");
    res.json(voters);
  } catch (err) {
    console.error("Error fetching voters:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
