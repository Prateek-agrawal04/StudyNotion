const User = require('../models/User.js');
const Profile = require('../models/Profile.js');
const Otp = require('../models/Otp.js');

const otpgenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mailSender = require('../utils/mailSender.js');

// sendotp
module.exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        const checkUserPresent = await User.findOne({ email });

        if (checkUserPresent) {
            return res.status(401).json({
                success: false,
                message: "User already registered"
            });
        }

        var otp = otpgenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });
        console.log("Generated OTP: ", otp);

        let result = await Otp.findOne({ otp: otp });

        while (result) {
            var otp = otpgenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false,
            });
            let result = await Otp.findOne({ otp: otp });
        }

        otpPayload = { email, otp };

        const otpBody = await Otp.create(otpPayload);
		console.log("OTP Body", otpBody);

        return res.status(200).json({
            success: true,
            message: "OTP Sent Successfully!",
            otp
        })

    } catch (error) {
        console.log("Error sending Otp", error)
        return res.status(501).json({
            success: false,
            message: error.message
        })
    }
}

// signUp
module.exports.signUp = async (req, res) => {
    try {
        const { firstName, lastName, email, password, confirmPassword, accountType, contactNumber, otp } = req.body;

        if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and ConfirmPassword value does not match. Please try again",
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists. Please signin to continue",
            });
        }

        const recentOtp = await Otp.find({ email }).sort({ createdAt: -1 }).limit(1);
        console.log(recentOtp[0])
        if (recentOtp.length === 0) {
            return res.status(400).json({
                success: false,
                message: "OTP Not Found",
            });
        }
        else if (recentOtp[0].otp !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const profileDetails = await Profile.create({
            gender: null,
            dateOfBirth: null,
            about: null,
            contactNumber: null,
        });

        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            accountType,
            additionalDetails: profileDetails._id,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        });

        return res.status(200).json({
            success: true,
            message: "User Registered Successfully",
            user,
        });
    } catch (error) {
        console.log("User registration failed", error);

        return res.status(500).json({
            success: false,
            message: "User registration failed. Please try again",
        });
    }
}

// Login
module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(403).json({
                success: false,
                message: 'All fields are required, please try again',
            });
        }

        let user = await User.findOne({ email }).populate("additionalDetails");
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User is not registered",
                user,
            });
        }

        if (await bcrypt.compare(password, user.password)) {
            const payload = {
                email: email,
                id: user._id,
                accountType: user.accountType,
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: '24h'
            });

            user.token = token;
            user.password = undefined;

            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            }
            console.log(process.env.JWT_SECRET);
            return res.cookie("token", token, options).status(200).json({
                success: true,
                message: "LoggedIn Successfully",
                user,
                token,
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "Password Incorrect",
            });
        }

    } catch (error) {
        console.log("User Login Failed", error);
        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again",
        });
    }
}

// changePassword
exports.changePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const userDetails = await User.findById(userId);

        const { oldPassword, newPassword, confirmPassword } = req.body;

        const isPasswordMatch = await bcrypt.compare(oldPassword, userDetails.password);

        if (!isPasswordMatch) {
            return res.status(200).json({
                success: false,
                message: "Old Password does not match",
            });
        }

        if (newPassword !== confirmPassword) {
            return res.status(200).json({
                success: false,
                message: "Password and confirmPassword does not match",
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const updatedUserDetails = await User.findByIdAndUpdate(
            { _id: userId },
            { password: hashedPassword },
            { new: true },
        );

        try {
            const emailResponse = await mailSender(
                updatedUserDetails.email,
                `Password updated successfully ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`,
                "Passowrd changed successfully. You can now login using new Password"
            );
            console.log("Email sent successfully", emailResponse.response);
            return res.status(200).json({
                success: true,
                message: "Password updated successfully"
            })
        } catch (error) {
            console.log("Error occured while sending mail", error);
            return res.status(500).json({
                success: false,
                message: "Error occured while sending mail",
                error: error.message,

            });
        }
    } catch (error) {
        console.log("User Login Failed", error);
        return res.status(500).json({
            success: false,
            message: "Login failed. Please try again",

        });
    }

}