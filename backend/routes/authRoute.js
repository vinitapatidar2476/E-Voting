const express = require("express");
const router = express.Router();
const {
  registerUser,
  adminLogin,
  voterLogin,
} = require("../controllers/authControllers");

router.post("/register", registerUser);
router.post("/admin/login", adminLogin);
router.post("/voter/login", voterLogin);

module.exports = router;
