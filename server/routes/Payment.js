const express = require("express");
const router = express.Router();

const {capturePayment, verifySignature} = require("../controllers/Payments");

const {auth, isStudent} = require("../middlewares/auth");

// Capture Payment
router.post("/capturePayment", auth, isStudent, capturePayment);

// Verify Signature
router.post("/verifySignature", verifySignature);

module.exports = router;