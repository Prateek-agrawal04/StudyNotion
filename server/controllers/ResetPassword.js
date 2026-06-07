const mailSender = require("../utils/mailSender");
const User = require('../models/User.js');

const bcrypt = require("bcrypt");
const crypto = require("crypto");

// resetPasswordToken
exports.resetPasswordToken = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(401).json({
                success: false,
                message: "Please specify email"
            });
        }
        const checkUserPresent = await User.findOne({ email });

        if (!checkUserPresent) {
            return res.status(401).json({
                success: false,
                message: "User not registered"
            });
        }

        const token = crypto.randomBytes(20).toString("hex");
        const updatedDetails = await User.findOneAndUpdate({ email: email }, {
            token: token,
            resetPasswordExpires: Date.now() + 5 * 60 * 1000,
        }, { new: true });

        console.log("Details", updatedDetails);

        const url = `http://localhost:3000/update-password/${token}`;

        await mailSender(email, "Password Reset Link", `Password Reset Link: ${url}`);

        return res.status(200).json({
            success: true,
            message: "Email sent successfully. Please check mail and change password"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Something went wrong while sending reset password link'
        });
    }
}

// resetPassword
exports.resetPassword = async (req, res) => {
    try {
        const { password, confirmPassword, token } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password not matching",
            });
        }

        const userDetails = await User.findOne({ token: token });
        if (!userDetails) {
            return res.status(400).json({
                success: false,
                message: "Token Invalid",
            });
        }

        if(userDetails.resetPasswordExpires < Date.now()){
            return res.status(200).json({
            success: false,
            message: "Token is expired. Please regenerate your token",
        });
    }
        const hashedPassword= await bcrypt.hash(password, 10);
        await User.findOneAndUpdate({token: token}, {password: hashedPassword}, {new: true});

        return res.status(200).json({
            success: true,
            message: "Password reset successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Password cannot be reset",
        });
    }
}