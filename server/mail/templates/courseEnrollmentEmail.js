exports.courseEnrollmentEmail = (courseName, name)=> {
    return `<!DOCTYPE html>
            <html lang="en">

            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Course Enrollment Confirmation</title>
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

                    .cta {
                        display: inline-block;
                        color: white;
                        text-decoration: none;
                        font-size: 16px;
                        font-weight: bold;
                        background-color: #0a64ff;
                        border-radius: 5px;
                        padding: 10px;
                        margin: 10px;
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
                    <div class="message">Course Registration Confirmation</div>
                    <div class="body">
                        <p>Dear <span class="highlight">${name}</span></p>
                        <p>You have successfully registered for the course <span class="highlight">${courseName}</span>. We
                            are excited to have you as a participant!</p>
                        <p>Please log in to your learning dashboard to access the course materials and start your learning journey.
                        </p>
                    </div>
                    <a class="cta" href="https://studynotion-edtech-project.vercel.app/dashboard">Go to Dashboard</a>
                    <div class="support"> <p>If you have any questions or need assistance, please feel free to reach out to us at <a
                            href="mailto:info@studynotion.com">info@studynotion.com</a>. We are here to help!</p></div>
                </div>
            </body>

            </html>`;
}