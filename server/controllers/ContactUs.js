const mailSender = require("../utils/mailSender");
const { contactUsEmail } = require("../mail/templates/contactFormRes")

exports.contactUsController = async (req, res)=> {
    const { email, firstName, lastName, message, phoneNo, countryCode } = req.body;
    console.log(req.body);
    try{
        const emailRes = await mailSender(
            email,
            "Your data sent successfully",
            contactUsEmail(email, firstName, lastName, message, phoneNo, countryCode)
        );
        console.log("E Mail Res: ", emailRes);
        return res.json({
            success: true,
            message: "E Mail sent successfully"
        })
    } catch (error){
        console.log("Error Message: ", error.message);
        return res.json({
            success: false,
            message: "Something went wrong..."
        })
    }
}