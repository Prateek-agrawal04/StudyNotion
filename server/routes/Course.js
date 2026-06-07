const express = require("express");
const router = express.Router();

const {createCourse, showAllCourses, getCourseDetails, deleteCourse} = require("../controllers/Course");
const {createCategory, showAllCategories, categoryPageDetails} = require("../controllers/Category");
const {createSection, updateSection, deleteSection} = require("../controllers/Section");
const {createSubSection, updatesubSection, deletesubSection} = require("../controllers/SubSection");
const {createRating, getAverageRating, getAllRatingsAndReviews} = require("../controllers/RatingAndReview");

const {auth, isStudent, isInstructor, isAdmin} = require("../middlewares/auth");


// Routes for Course
// Create a new Course
router.post("/createCourse", auth, isInstructor, createCourse);

// Show all courses
router.get("/showAllCourses", showAllCourses);

// Get Course Details
router.get("/getCourseDetails", getCourseDetails);

// Delete the course
router.delete("/deleteCourse", deleteCourse);


// Routes for Category
// Create a new Category
router.post("/createCategory", auth, isAdmin, createCategory);

// Show all categories
router.get("/showAllCategories", showAllCategories);

// Category Details Page
router.get("/categoryPageDetails", categoryPageDetails);


// Routes for Section
// Create a new Section
router.post("/createSection", auth, isInstructor, createSection);

// Update a Section
router.put("/updateSection", auth, isInstructor, updateSection);

// Delete a Section
router.delete("/deleteSection", auth, isInstructor, deleteSection);


// Routes for SubSection
// Create a new SubSection
router.post("/createSubSection", auth, isInstructor, createSubSection);

// Update a SubSection
router.put("/updatesubSection", auth, isInstructor, updatesubSection);

// Delete a SubSection
router.delete("/deletesubSection", auth, isInstructor, deletesubSection);


// Routes for RatingAndReviews
// Create a new Rating
router.post("/createRating", auth, isStudent, createRating);

// Route for Average Rating
router.get("/getAverageRating", getAverageRating);

// Show all Ratings and Reviews
router.get("/getReviews", getAllRatingsAndReviews);

module.exports = router;