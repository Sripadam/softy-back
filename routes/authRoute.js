import express from "express"
import { login, register, refreshToken, logout } from "../controller/auth.js"
import rateLimit from 'express-rate-limit'
const router = express.Router()

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 3,
  message: { message: 'Too many login attempts, try again later.' }
});




router.post("/login", loginLimiter, login)
router.post("/signup",register)
router.post("/refresh", refreshToken)
router.post("/logout", logout)

export default router