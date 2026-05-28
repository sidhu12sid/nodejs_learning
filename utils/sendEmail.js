const nodeMailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const sendOtpMail = async (email, otp, htmlTemplate) => {
    try {
        let htmlTemplate = fs.readFileSync(
            path.join(
                __dirname,
                '/mailtemplates/otpverificationTemplate.html'
            ),
            'utf8'

        )
    }
    catch (err) {
        throw new Error(err.message);
    }
}