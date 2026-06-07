const Course = require('../models/Course.js');
const Section = require('../models/Section.js');

exports.createSection = async (req, res) => {
    try {
        const { sectionName, courseId } = req.body;

        if (!sectionName || !courseId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const newSection = await Section.create({ sectionName });

        const updatedCourseDetails = await Course.findByIdAndUpdate(courseId,
            {
                $push: {
                    courseContent: newSection._id
                }
            },
            { new: true },
        ).populate({
            path: "courseContent",
            populate: {
                path: "subSection",
            }
        });
        console.log(updatedCourseDetails);
        return res.status(200).json({
            success: true,
            message: "Section created successfully",
            updatedCourseDetails,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to create Section",
            error: error.message,
        });
    }
}

exports.updateSection = async (req, res) => {
    try {
        const {sectionName, sectionId}= req.body;

        if (!sectionName || !sectionId) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const updatedSection = await Section.findByIdAndUpdate(sectionId, {sectionName}, {new: true});

        return res.status(200).json({
            success: true,
            message: "Section updated successfully",
            data: updatedSection,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to update Section",
            error: error.message,
        });
    }
}

exports.deleteSection= async (req, res)=> {
    try{
        const {sectionId, courseId}= req.body;

        const updatedCourse = await Course.findByIdAndUpdate(
            {_id: courseId},
            {
                $pull: {
                    courseContent: sectionId,
                }
            },
            {new: true}
        )

        await Section.findByIdAndDelete(sectionId);

        return res.status(200).json({
            success: true,
            message: "Section deleted successfully",
            data: updatedCourse,
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to delete Section",
            error: error.message,
        });
    }
}