const Category = require('../models/Category.js');
const Course = require('../models/Course.js');

exports.createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
            const categoryDetails = await Category.create({
                name: name,
                description: description,
            })
            console.log(categoryDetails);

            return res.status(200).json({
                success: true,
                message: "Category created successfully"
            })
    } catch (error) {
        return res.status(501).json({
            success: false,
            message: error.message,
        });
    }
}

exports.showAllCategories = async (req, res) => {
    try {
        const allCategory = await Category.find({}, { name: true, description: true });
        return res.status(200).json({
            success: true,
            message: "All Categories fetched successfully",
            allCategory,
        })
    } catch (error) {
        return res.status(501).json({
            success: false,
            message: error.message,
        })
    }
}

// categoryPageDetails
exports.categoryPageDetails = async (req, res) => {
    try {
        const { categoryId } = req.body;

        const selectedCategory = await Category.findById(categoryId).populate("courses").exec();

        if (!selectedCategory) {
            return res.status(404).json({
                success: false,
                message: "Course not found for selected category"
            });
        }

        const differentCategories = await Category.find({
            _id: { $ne: categoryId }
        }).populate("courses").exec();

        const topSellingCourses = await Course.aggregate([
            {
                $addFields: {
                    studentCount: { $size: "$studentsEnrolled" }
                }
            },
            {
                $sort: {
                    studentCount: -1
                },
            },
            {
                $limit: 10
            }
        ]);

        res.status(200).json({
            success: true,
            message: "Courses fetched successfully",
            data: {
                selectedCategory,
                differentCategories,
                topSellingCourses,
            }
        });
    } catch (error) {
        return res.status(501).json({
            success: false,
            message: error.message
        });
    }
}