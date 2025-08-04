const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Voter = require("../models/Voter");

const JWT_SECRET = process.env.JWT_SECRET;

exports.registerUser = async (req, res) => {
  const { role, username, voterId, password } = req.body;

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    if (role === "admin") {
      const existing = await Admin.findOne({ username });
      if (existing)
        return res.status(400).json({ message: "Admin already exists" });

      const newAdmin = new Admin({ username, passwordHash });
      await newAdmin.save();
      return res.status(201).json({ message: "Admin registered successfully" });
    }

    if (role === "voter") {
      const existing = await Voter.findOne({ voterId });
      if (existing)
        return res.status(400).json({ message: "Voter already exists" });

      const newVoter = new Voter({ voterId, passwordHash });
      await newVoter.save();
      return res.status(201).json({ message: "Voter registered successfully" });
    }

    return res.status(400).json({ message: "Invalid role" });
  } catch (err) {
    console.error("Registration Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.adminLogin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ message: "Invalid credentials" });

    if (admin.locked)
      return res
        .status(403)
        .json({ message: "Account locked due to multiple failed attempts" });

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      admin.loginAttempts += 1;
      if (admin.loginAttempts >= 3) admin.locked = true;
      await admin.save();
      return res.status(401).json({ message: "Invalid credentials" });
    }

    admin.loginAttempts = 0;
    await admin.save();

    const token = jwt.sign({ id: admin._id, role: "admin" }, JWT_SECRET, {
      expiresIn: "4h",
    });
    res.json({ token, message: "Admin logged in successfully" });
  } catch (err) {
    console.error("Admin Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.voterLogin = async (req, res) => {
  const { voterId, password } = req.body;

  try {
    const voter = await Voter.findOne({ voterId });
    if (!voter) return res.status(401).json({ message: "Invalid credentials" });

    if (voter.locked)
      return res
        .status(403)
        .json({ message: "Account locked due to multiple failed attempts" });

    const valid = await bcrypt.compare(password, voter.passwordHash);
    if (!valid) {
      voter.loginAttempts += 1;
      if (voter.loginAttempts >= 3) voter.locked = true;
      await voter.save();
      return res.status(401).json({ message: "Invalid credentials" });
    }

    voter.loginAttempts = 0;
    await voter.save();

    const token = jwt.sign({ id: voter._id, role: "voter" }, JWT_SECRET, {
      expiresIn: "4h",
    });
    res.json({ token, message: "Voter logged in successfully" });
  } catch (err) {
    console.error("Voter Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
