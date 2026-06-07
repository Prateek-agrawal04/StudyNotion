const Category = require('../models/Category.js');
const Course = require('../models/Course.js');
const User = require('../models/User.js');
const RatingAndReview = require('../models/RatingandReview.js');
const CourseProgress = require('../models/CourseProgress.js');
const Section = require('../models/Section.js');
const SubSection = require('../models/SubSection.js');

const { uploadFileToCloudinary } = require('../utils/fileUploader.js');

// Create Course
exports.createCourse = async (req, res) => {
    try {
        let { courseName, courseDescription, whatYouWillLearn, price, category, tag, instructions, status } = req.body;

        const thumbnail = req.files.thumbnailImage;

        if (!courseName || !courseDescription || !whatYouWillLearn || !price || !category || !thumbnail || !tag || !instructions) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const userId = req.user.id;
        const instructorDetails = await User.findById(userId);
        console.log("Instructor Details: ", instructorDetails);

        if (!instructorDetails) {
            return res.status(400).json({
                success: false,
                message: 'Instructor Details not found'
            });
        }

        const categoryDetails = await Category.findById(category);
        if (!categoryDetails) {
            return res.status(400).json({
                success: false,
                message: 'Category Details not found'
            });
        };

        if (!status || status === undefined) {
            status = "Draft";
        }

        const thumbnailImage = await uploadFileToCloudinary(thumbnail, process.env.FOLDER_NAME);

        const newCourse = await Course.create({
            courseName,
            instructor: instructorDetails._id,
            courseDescription,
            whatYouWillLearn,
            price,
            tag,
            status,
            instructions,
            category: categoryDetails._id,
            thumbnail: thumbnailImage.secure_url,
        });

        await User.findByIdAndUpdate(
            { _id: instructorDetails._id },
            {
                $push: {
                    courses: newCourse._id
                }
            },
            { new: true },
        );

        await Category.findByIdAndUpdate(
            { _id: categoryDetails._id },
            {
                $push: {
                    courses: newCourse._id
                }
            },
            { new: true },
        );

        return res.status(200).json({
            success: true,
            message: 'Course created successfully',
            data: newCourse
        });
    } catch (error) {
        console.log(error);
        return res.status(404).json({
            success: false,
            message: 'Something went wrong while creating course'
        });
    }
}

// Get All Courses
exports.showAllCourses = async (req, res) => {
    try {
        const allCourses = await Course.find({}, {
            courseName: true,
            price: true,
            thumbnail: true,
            instructor: true,
            ratingAndReviews: true,
            studentsEnrolled: true,
        }).populate("instructor").exec();

        return res.status(200).json({
            success: true,
            message: 'Data for all courses fetched successfully',
            data: allCourses,
        });
    } catch (error) {
        console.log(error);
        return res.status(404).json({
            success: false,
            message: 'Cannot get all courses',
            error: error.message
        });
    }
}

// getCourseDetails
exports.getCourseDetails = async (req, res) => {
    try {
        const { courseId } = req.body;
        const courseDetails = await Course.find(
            { _id: courseId })
            .populate({
                path: "instructor",
                populate: {
                    path: "additionalDetails"
                }
            })
            .populate("category")
            .populate("ratingAndReviews")
            .populate({
                path: "courseContent",
                populate: {
                    path: "subSection"
                }
            })
            .populate({
                path: "studentsEnrolled",
                populate: {
                    path: "additionalDetails"
                }
            })
            .exec();

        if (!courseDetails) {
            return res.status(400).json({
                success: false,
                message: `Cannot find course with ${courseId}`,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course Details fetched successfully",
            data: courseDetails
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Cannot get course details',
            error: error.message
        });
    }
}

// Delete the course
exports.deleteCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: 'Course ID is required'
            });
        }
        const courseDetails = await Course.findById(courseId);
        if (!courseDetails) {
            return res.status(400).json({
                success: false,
                message: 'Course ID is invalid'
            });
        }

        const instructorId = courseDetails.instructor;
        const instructor = await User.findByIdAndUpdate(
            { _id: instructorId },
            {
                $pull: {
                    courses: courseId
                }
            },
            { new: true }
        );
        if (!instructor) {
            return res.status(400).json({
                success: false,
                message: 'Instructor not found'
            });
        }

        const categoryId = courseDetails.category;
        const category = await Category.findByIdAndUpdate(
            { _id: categoryId },
            {
                $pull: {
                    courses: courseId
                }
            },
            { new: true }
        );
        if (!category) {
            return res.status(400).json({
                success: false,
                message: 'Category not found'
            });
        }

        const studentsIds = courseDetails.studentsEnrolled;
        if (studentsIds.length > 0) {
            try {
                await User.updateMany(
                    {
                        _id: { $in: studentsIds },
                    },
                    {
                        $pull: {
                            courses: courseId,
                        }
                    },
                )
            } catch (error) {
                return res.status(400).json({
                    success: false,
                    message: 'Cannot unenroll students from the course',
                    error: error.message
                });
            }

        }

        // Delete Ratings
        const ratingsIds = courseDetails.ratingAndReviews;
        if (ratingsIds.length > 0) {
            try {
                await RatingAndReview.deleteMany(
                    {
                        _id: { $in: ratingsIds },
                    }
                )
            } catch (error) {
                return res.status(400).json({
                    success: false,
                    message: 'Cannot delete ratings for the course',
                    error: error.message
                });
            }
        }

        // These are not implemented
        // Delete Course Progress
        // Delete thumbnail and videos of subsection

        // Delete Sections and SubSections
        const sectionIds = courseDetails.courseContent;
        if (sectionIds.length > 0) {
            try {
                for (const sectionId of sectionIds) {
                    const section = await Section.findById(sectionId);
                    if (!section) {
                        return res.status(400).json({
                            success: false,
                            message: 'Section ID is invalid'
                        });
                    }
                    await SubSection.deleteMany(
                        {
                            _id: {
                                $in: section.subSection
                            }
                        }
                    );
                    await Section.findByIdAndDelete(sectionId);
                }
            } catch (error) {
                return res.status(400).json({
                    success: false,
                    message: 'Cannot delete sections and subsections of this course',
                    error: error.message
                });
            }
        }

        await Course.findByIdAndDelete(courseId);

        return res.status(200).json({
            success: true,
            message: 'Course deleted successfully'
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Cannot delete course',
            error: error.message
        });
    }
}