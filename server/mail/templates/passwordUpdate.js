exports.passwordUpdated = (email, name) => {
    return `<!DOCTYPE html>
            <html lang="en">

            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Password Update Confirmation</title>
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
                    <a href="https://studynotion-edtech-project.vercel.app"><img src="StudyNotion.png" alt="StudyNotion logo"> </a>
                    <div class="message">Password Update Confirmation</div>
                    <div class="body">
                        <p>Hey <span class="highlight">${name}</span></p>
                        <p>Your password has been successfully updated for the email <span class="highlight">${email}</p>
                        <p>If you did not request this password change, please contact us immediately to secure your account.</p>
                    </div>
                    <div class="support"> <p>If you have any questions or need assistance, please feel free to reach out to us at <a
                            href="mailto:info@studynotion.com">info@studynotion.com</a>. We are here to help!</p></div>
                </div>
            </body>

            </html>`;
}