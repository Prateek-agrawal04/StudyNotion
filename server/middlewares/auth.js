const User = require('../models/User.js');
const jwt = require("jsonwebtoken");

// auth
module.exports.auth = async (req, res, next) => {
    try {
        const token = req.cookies?.token || req.body?.token || req.header("Authorization")?.replace("Bearer ", "");
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Token is missing"
            });
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);
            req.user = decode;
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Token is Invalid"
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error Authenticating User"
        });
    }
}

// isStudent
module.exports.isStudent = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a protected Student's route"
            });
        }
        next();
    } catch (error) {
        return res.status(501).json({
            success: false,
            message: "User can't be verified"
        });
    }
}

// isInstructor
module.exports.isInstructor = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Instructor") {
            return res.status(401).json({
                success: false,
                message: "This is a protected Instructor's route"
            });
        }
        next();
    } catch (error) {
        return res.status(501).json({
            success: false,
            message: "User can't be verified"
        });
    }
}

// isAdmin
module.exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Admin") {
            return res.status(400).json({
                success: false,
                message: "This is a protected Admin's route only"
            });
        }
        next();
    } catch (error) {
        return res.status(501).json({
            success: false,
            message: "User can't be verified"
        });
    }
}