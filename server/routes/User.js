const express = require("express");
const router = express.Router();

const {sendOtp, signUp, login, changePassword} = require("../controllers/Auth");
const {resetPasswordToken, resetPassword} = require("../controllers/ResetPassword");

const {auth} = require("../middlewares/auth");

// SignUp
router.post("/signUp", signUp);

// Login
router.post("/login", login);

// Send OTP
router.post("/sendotp", sendOtp);

// Change Password
router.post("/changePassword", auth, changePassword);

// Reset Password Token
router.post("/reset-password-token", resetPasswordToken);

// Reset Password
router.post("/reset-password", resetPassword);

module.exports= router