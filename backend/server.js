require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config");
const app = express();
const authRoutes = require("./routes/authRoute");
const candidateRoutes = require("./routes/candidateRoutes");
const voteRoute = require("./routes/voteRoute");
const votingRoutes = require("./routes/votingRoutes");
connectDB();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;

app.use("/api/auth", authRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/vote", voteRoute);
app.use("/api/voting", votingRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
