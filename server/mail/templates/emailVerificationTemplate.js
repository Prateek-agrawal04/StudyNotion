const otpTemplate = (otp) => {
    return `<!DOCTYPE html>
            <html lang="en">

            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>OTP Verification Email</title>
                <style>
                    body {
                        background-color: #ffffff;
                        font-family: Arial, sans-serif;
                        font-size: 16px;
                        color: #333333;
                        margin: 0;
                        padding: 0;
                    }

                    .container {
                        margin: 30px;
                        text-align: center;
                    }

                    img {
                        max-height: 115px;
                        max-width: 60vw;
                    }

                    .message {
                        font-weight: bold;
                        font-size: 18px;
                    }

                    .body {
                        font-size: 16px;
                    }
                    .highlight{
                        font-weight: bold;
                    }
                    
                    .support{
                        font-size: 14px;
                        color: 999999;
                    }
                </style>
            </head>

            <body>
                <div class="container">
                    <a href="https://studynotion-edtech-project.vercel.app"><img src="https://res.cloudinary.com/da7hea1uf/image/upload/v1779819796/StudyNotion_ggdkhh.png" alt="StudyNotion logo"> </a>
                    <div class="message">OTP Verification Email</div>
                    <div class="body">
                        <p>Dear User,</p>
                        <p>Thank you for registering with StudyNotion. To complete your registration, please use the following OTP
                                (One-Time Password) to verify your account:</p>
                                <h2 class="highlight">${otp}</h2>
                        <p>This OTP is valid for 5 minutes. If you did not request this verification, please disregard this email.
                            Once your account is verified, you will have access to our platform and its features.</p>
                    </div>
                    <div class="support"> <p>If you have any questions or need assistance, please feel free to reach out to us at <a
                            href="mailto:info@studynotion.com">info@studynotion.com</a>. We are here to help!</p></div>
                </div>
            </body>

            </html>`;
};

module.exports = otpTemplate;