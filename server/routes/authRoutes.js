const express = require("express");
const router = express.Router();

const {
  register,
  login,
  refreshToken,
  deleteRefreshTokens,
} = require("../controllers/authController");

router.post("/register", register);

router.post("/login", login);

router.post("/new-token", refreshToken);

router.delete("/logout", deleteRefreshTokens);

module.exports = router;
