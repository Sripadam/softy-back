import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { mongoService } from "../services/mongodbService.js"
// const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/token');

// Helper functions
const signAccessToken = (payload) =>
  jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });

const signRefreshToken = (payload) =>
  jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

const verifyRefreshToken = (token) =>
  jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);


// -----------------------------
// REGISTER (SIGNUP)
// -----------------------------
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const User = mongoService.model("User");

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(409).json({ message: "Email already used" });

    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    await User.create({ name, email, passwordHash });

    return res.status(201).json({ message: "User created" });
  } catch (error) {
    console.error("Signup error:", error.message);
    return res
      .status(500)
      .json({ message: "Failed to register", error: error.message });
  }
};


// -----------------------------
// LOGIN
// -----------------------------
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const User = mongoService.model("User");

    // find user
    const user = await User.findOne({ email });
    
    if (!user)
      return res.status(401).json({ message: "Invalid credentials" });

    // compare password
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    // create payload
    const payload = { id: user._id, role: user.role };

    // create tokens
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    // send refresh token in HTTP-only cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      message: "Login successful",
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
    });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({
      message: "Failed to login",
      error: err.message,
    });
  }
};


// -----------------------------
// REFRESH TOKEN
// -----------------------------
export const refreshToken = (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token)
      return res.status(401).json({ message: "No refresh token provided" });

    const payload = verifyRefreshToken(token);

    const newAccessToken = signAccessToken({
      id: payload.id,
      role: payload.role,
    });

    return res.status(200).json({ accessToken: newAccessToken });

  } catch (err) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
};


// -----------------------------
// LOGOUT
// -----------------------------
export const logout = (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
  });

  return res.json({ message: "Logged out successfully" });
};