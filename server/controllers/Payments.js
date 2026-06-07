const {instance}= require("../config/razorpay.js");
const Course = require('../models/Course.js');
const User = require('../models/User.js');
const mailSender= require("../utils/mailSender.js");
const {courseEnrollmentEmail}= require("../mail/templates/courseEnrollmentEmail.js");
const { Mongoose } = require("mongoose");

exports.capturePayment= async (req, res)=> {
    const {course_id} = req.body;
    const user_id= req.user.id;

    if(!course_id){
        return res.status(400).json({
            success: false,
            message: "Please provide valid course ID"
        })
    }

    let course;
    try{
        course= await Course.findById(course_id);
        if(!course){
            return res.status(400).json({
            success: false,
            message: "Course not found"
        });
        }

        const uid= new mongoose.Types.ObjectId(user_id);
        if(course.studentsEnrolled.includes(uid)){
            return res.status(400).json({
            success: false,
            message: "Student already enrolled"
        });
        }
    } catch (error){
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }

    const amount= course.price;
    const currency= "INR";

    const options= {
        amount: amount * 100,
        currency,
        receipt: Math.random(Date.now()).toString(),
        notes: {
            courseId: course_id,
            userId: user_id,
        }
    }

    try{

        const paymentResponse = await instance.orders.create(options);
        console.log(paymentResponse);
        return res.status(200).json({
            success: true,
            message: "Order created successfully",
            courseName: course.courseName,
            courseDescription: course.courseDescription,
            thumbnail: course.thumbnail,
            orderId: paymentResponse.id,
            currency: paymentResponse.currency,
            amount: paymentResponse.amount,
        });

    } catch (error){
        console.error(error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

exports.verifySignature = async (req, res)=> {
    const webhookSecret = "12345678";

    const signature = req.headers["x-razorpay-signature"];

    const shasum= crypto.createHmac("sha256", webhookSecret);
    shasum.update(JSON.stringify(req.body));
    const digest= shasum.digest("hex");

    if(signature === digest){
        console.log("Payment Authorized");

        const {courseId, userId} = req.body.payload.payment.entity.notes;

        try{
            const enrolledCourse = Course.findOneAndUpdate(
                {_id: courseId},
                {$push: {studentsEnrolled: userId}},
                {new: true},
            );

            if(!enrolledCourse){
                return res.status(500).json({
                    success: false,
                    message: "Course not found",
                })
            }

            console.log(enrolledCourse);

            const enrolledStudent = User.findOneAndUpdate(
                {_id: userId},
                {$push: {courses: courseId}},
                {new: true},
            );

            console.log(enrolledStudent);

            const emailResponse = mailSender(
                enrolledStudent.email,
                `Congratulations you have enrolled into ${enrolledCourse.courseName} course`,
                "Congratulations from StudyNotion",
            );

            console.log(emailResponse);
            return res.status(200).json({
                    success: true,
                    message: "Signature verified and Course added",
                })
        } catch (error){
            console.log(error)
            return res.status(500).json({
                    success: false,
                    message: "Course not found",
                })
        }
    }
    else{
        return res.status(500).json({
                    success: false,
                    message: "Signature not verified",
                })
    }
}