const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  party: {
    type: String,
    required: true,
  },
  votes: {
    type: Number,
    default: 0,
  },
  symbol: { type: String, required: true },
});

module.exports = mongoose.model("Candidate", candidateSchema);
