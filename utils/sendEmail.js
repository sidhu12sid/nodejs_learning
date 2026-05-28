const nodeMailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const sendOtpMail = async (email, otp) => {
    try {
        let htmlTemplate = fs.readFileSync(
            path.join(
                __dirname,
                './mailtemplates/otpverificationTemplate.html'
            ),
            'utf8'
        )

        htmlTemplate = htmlTemplate.replace(
            '{{OTP}}',
            otp
        );

        const transporter = nodeMailer.createTransport({

            service: 'gmail',

            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASSWORD
            }

        });

        await transporter.sendMail({

            from: process.env.SMTP_EMAIL,

            to: email,

            subject: 'OTP Verification',

            html: htmlTemplate

        });

        console.log('OTP Email Sent');
    }
    catch (err) {
        throw new Error(err.message);
    }
}

module.exports = {
    sendOtpMail
};