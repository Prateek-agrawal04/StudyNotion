const Section = require('../models/Section.js');
const SubSection = require('../models/SubSection.js');

const { uploadFileToCloudinary } = require('../utils/fileUploader.js');

exports.createSubSection = async (req, res) => {
    try {
        const { title, description, sectionId } = req.body;

        console.log("req.files", req.files)
        const video = req.files.videoFile;

        if (!title || !timeDuration || !description || !video) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        console.log("video", video);
        const uploadedVideo = await uploadFileToCloudinary(video, process.env.FOLDER_NAME);
        console.log("uploaded", uploadedVideo)

        const subSectionDetails = await SubSection.create({
            title: title,
            timeDuration: `${uploadedVideo.duration}`,
            description: description,
            videoUrl: uploadedVideo.secure_url,
        });

        const updatedSection = await Section.findByIdAndUpdate(sectionId, {
            $push: {
                subSection: subSectionDetails._id
            }
        }, { new: true }).populate("subSection");

        console.log(updatedSection);

        return res.status(200).json({
            success: false,
            message: "SubSection created successfully",
            updatedSection,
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

exports.updatesubSection = async (req, res) => {
    try {
        const { title, timeDuration, description, subSectionId } = req.body;
        const subSection = await SubSection.findById(subSectionId);

        if (!subSection) {
            return res.status(404).json({
                success: false,
                message: "SubSection not found",
            })
        }

        if (title !== undefined) {
            subSection.title = title
        }

        if (description !== undefined) {
            subSection.description = description
        }
        if (req.files && req.files.video !== undefined) {
            const video = req.files.video
            const uploadDetails = await uploadFileToCloudinary(
                video,
                process.env.FOLDER_NAME
            )
            subSection.videoUrl = uploadDetails.secure_url
            subSection.timeDuration = `${uploadDetails.duration}`
        }

        await subSection.save()

        return res.json({
            success: true,
            message: "Section updated successfully",
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to update SubSection",
            error: error.message,
        });
    }
}

exports.deletesubSection = async (req, res) => {
    try {
        const { subSectionId } = req.params;

        await SubSection.findByIdAndDelete(subSectionId);

        return res.status(200).json({
            success: true,
            message: "SubSection deleted successfully",
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to delete SubSection",
            error: error.message,
        });
    }
}