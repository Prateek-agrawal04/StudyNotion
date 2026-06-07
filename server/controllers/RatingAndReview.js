const Course = require('../models/Course.js');
const RatingAndReview = require('../models/RatingandReview.js');

// createRating
exports.createRating = async (req, res) =>{
    try{
        const userId = req.user.id;
        const {review, rating, courseId} = req.body;

        const courseDetails = await Course.findOne({
            _id: courseId,
            studentsEnrolled: {$elemMatch: {$eq: userId}},
            });

        if(!courseDetails){
          return res.status(404).json({
            success: false,
            message: "Student is not enrolled in the course",
        });  
        }

        const alreadyReviewed = await RatingAndReview.findOne({
            user: userId,
            course: courseId,
        });

        if(alreadyReviewed){
            return res.status(404).json({
            success: false,
            message: "Course is already reviewed reviewed by the user",
        });
        }

        const ratingReview = await RatingAndReview.create({
            rating,
            review,
            user: userId,
            course: courseId
        });

        const updatedCourseDetail = await Course.findByIdAndUpdate(
            {_id: courseId},
            {
                $push: {
                    ratingAndReviews: ratingReview._id,
                }
            },
            {new: true}
        );
        console.log(updatedCourseDetail);

        return res.status(200).json({
            success: true,
            message: "Rating and review created successfully",
            data: ratingReview,
        });
        
    } catch (error){
        return res.status(500).json({
            success: false,
            message: "Unable to create rating",
            error: error.message,
        });
    }
}

// getAverageRating
exports.getAverageRating = async (req, res) => {
    try{
        const courseId = req.body.courseId;

        const result = await RatingAndReview.aggregate([
            {
                $match: {
                    course: new mongoose.Types.ObjectId(courseId),
                }
            },
            {
                $group: {
                    _id: null,
                    averageRating: {$avg: "$rating"}
                }
            }
        ]);

        if(result.length > 0){
            return res.status(200).json({
            success: true,
            message: "Average rating fetched successfully",
            averageRating: result[0].averageRating,
        });
        }

        return res.status(200).json({
            success: true,
            message: "Average rating is 0, no ratings till now",
            averageRating: 0
        })
    } catch (error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch average rating",
            error: error.message,
        });
    }
}

// getAllRatings
exports.getAllRatingsAndReviews = async (req, res)=> {
    try{
        const allReviews = await RatingAndReview.find({})
                                .sort({rating: "desc"})
                                .populate({
                                    path: "user",
                                    select: "firstName lastName email image"
                                })
                                .populate({
                                    path: "course",
                                    select: "courseName"
                                })
                                .exec();
    } catch (error){
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch average rating",
            error: error.message,
        });
    }
}