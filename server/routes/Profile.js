const express= require("express");
const router = express.Router();

const {updateProfile, deleteAccount, getAllUserDetails, updateDisplayPicture, getEnrolledCourses} = require("../controllers/Profile");

const {auth} = require("../middlewares/auth");

// Update Profile
router.put("/updateProfile", auth, updateProfile);

// Delete Account
router.delete("/deleteAccount", auth, deleteAccount);

// Get All User Details
router.get("/getUserDetails", auth, getAllUserDetails);

// Update Display Picture
router.put("/updateDisplayPicture", auth, updateDisplayPicture);

// Get All enrolled courses of the user
router.get("/getEnrolledCourses", auth, getEnrolledCourses);

module.exports= router;