const mongoose = require("mongoose");
const mailSender = require("../utils/mailSender");
const emailTemplate = require("../mail/templates/emailVerificationTemplate")

const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
    },
    otp: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 5 * 60,
    },
});

async function sendVerificationMail(email, otp) {
    try {
        const mailResponse = await mailSender(email, "Verification Mail from StudyNotion", emailTemplate(otp));

    } catch (error) {
        console.log("Error occured while sending mail", error);
    }
}

otpSchema.pre("save", async function () {
    await sendVerificationMail(this.email, this.otp);
});

module.exports = mongoose.model("Otp", otpSchema);