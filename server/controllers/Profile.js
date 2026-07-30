const Profile = require('../models/Profile.js');
const User = require('../models/User.js');
const CourseProgress = require('../models/CourseProgress.js');
const Course = require('../models/Course.js');
const { uploadFileToCloudinary } = require('../utils/fileUploader.js');

exports.updateProfile = async (req, res) => {
    try {
        const { dateOfBirth = "", about = "", contactNumber, gender, firstName, lastName } = req.body;
        const userId = req.user.id;

        if (!userId || !contactNumber || !gender || !firstName) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const userDetails = await User.findById(userId);
        userDetails.firstName = firstName;
        userDetails.lastName = lastName;

        const profileId = userDetails.additionalDetails;
        const profileDetails = await Profile.findById(profileId);

        profileDetails.dateOfBirth = dateOfBirth;
        profileDetails.contactNumber = contactNumber;
        profileDetails.about = about;
        profileDetails.gender = gender;

        await profileDetails.save();

       let user = await userDetails.populate("additionalDetails");

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: user,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to update profile",
            error: error.message,
        });
    }
}

exports.deleteAccount = async (req, res) => {
    try {
        const id = req.user.id;

        const userDetails = await User.findById(id);
        if (!userDetails) {
            return res.status(400).json({
                success: false,
                message: "User ID is invalid",
            });
        }

        await Profile.findByIdAndDelete({ _id: userDetails.additionalDetails });

        await CourseProgress.deleteMany({
            _id: { $in: userDetails.courseProgress }
        });

        await Course.updateMany({ studentsEnrolled: id }, {
            $pull: {
                studentsEnrolled: id
            }
        });

        await User.findByIdAndDelete({ _id: id });

        return res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to delete account",
            error: error.message,
        });
    }
}

exports.getAllUserDetails = async (req, res) => {
    try {
        const id = req.user.id;

        const userDetails = await User.findById(id).populate("additionalDetails");
        if (!userDetails) {
            return res.status(400).json({
                success: false,
                message: "Invalid User ID",
            });
        }

        return res.status(200).json({
            success: true,
            message: "User data fetched successfully",
            data: userDetails,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to fetch account details",
            error: error.message,
        });
    }
}

// updateDisplayPicture
exports.updateDisplayPicture = async (req, res)=> {
    try{
        const displayPicture = req.files.displayPicture;

        const userId = req.user.id;

        const uploadedImage = await uploadFileToCloudinary(displayPicture, process.env.FOLDER_NAME, 1000, 1000);
        console.log(uploadedImage);

        const updatedUserDetails = await User.findByIdAndUpdate(
            {_id: userId},
            {image: uploadedImage.secure_url},
            {new: true}
        ).populate("additionalDetails");

        return res.status(200).json({
            success: true,
            message: "Profile picture updated successfully",
            data: updatedUserDetails,
        });
        
    } catch (error){
        return res.status(500).json({
            success: false,
            message: "Unable to update profile picture",
            error: error.message,
        });
    }
}

// Get Enrolled Courses
exports.getEnrolledCourses = async (req, res) => {
    try{
        const userId = req.user.id;
        const userDetails = await User.findById(
            {_id: userId},
        ).populate("courses")
        .exec();

        if(!userDetails){
            return res.status(400).json({
            success: false,
            message: `Couldn't find user with id : ${userId}`,
        });
        }

        return res.status(200).json({
            success: true,
            message: "Enrolled courses fetched successfully",
            data: userDetails.courses,
        });
    } catch (error){
        return res.status(500).json({
            success: false,
            message: "Unable to fetch enrolled courses",
            error: error.message,
        });
    }
};