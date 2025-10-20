const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const moment = require("moment");
require("dotenv").config();
const { generateAccessToken } = require("../middlewares/authMiddleware");
let refreshTokens = [];
const argon2 = require("argon2");

const register = async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const existingUser = await User.findOne({ username: username });
    if (existingUser) {
      return res.status(403).json({ message: "username already taken!" });
    } else {
      const hashedPassword = await argon2.hash(password);
      console.log("hashedPassword", hashedPassword);
      const user = await User.create({
        username,
        password: hashedPassword,
        role,
      });
      return res
        .status(200)
        .json({ message: "User created successfully!", data: user });
    }
  } catch (error) {
    res.status(500).json({ message: "error creating user" });
  }
};

const login = async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const user = await User.findOne({ username: username, role: role });
    if (!user) {
      return res
        .status(400)
        .json({ message: "user doesn't exist, please register first" });
    }
    const verifyPassword = await argon2.verify(user.password, password);

    if (!verifyPassword) {
      return res.status(400).json({ message: "incorrect password" });
    }

    const userData = {
      userId: user._id,
      username: user.username,
      role: user.role,
    };

    const accessToken = generateAccessToken(userData);
    const refreshToken = jwt.sign(userData, process.env.REFRESH_TOKEN_SECRET);

    // try {
    //   res.cookie("jwtoken", accessToken, {
    //     expires: new Date(Date.now() + 900000),
    //     httpOnly: true,
    //   });
    // } catch (error) {
    //   console.log("cookie error:", error);
    // }

    return res.status(200).json({
      message: "Login successful",
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    res.status(400).json({ message: "error logging in" });
  }
};

const refreshToken = (req, res) => {
  const refreshToken = req.body.token;
  if (!refreshToken) return res.sendStatus(401); //unauthorized

  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.statusCode(403);
    const accessToken = generateAccessToken({
      userId: user.userId,
      username: user.username,
      role: user.role,
    });
    res.json({
      accessToken: accessToken,
      username: user.username,
      userId: user.userId,
    });
  });
};

const deleteRefreshTokens = (req, res) => {
  if (refreshTokens.length > 0) {
    refreshTokens = refreshTokens.filter((token) => token !== req.body.token);
    res.sendStatus(204);
    console.log("refreshTokens:", refreshTokens);
  } else {
    console.log("no tokens to delete");
    res.sendStatus(204);
  }
};

module.exports = { register, login, refreshToken, deleteRefreshTokens };
