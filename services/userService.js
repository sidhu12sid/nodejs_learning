const userModel = require('../models/User');
const utils = require('../utils/basicUtils');
const sendMail = require('../utils/sendEmail');


const registerUser = async (data) => {
    try {

        const validator = require('validator');

        if (!validator.isEmail(data.email)) {
            throw new Error('Invalid Email');
        }
        //checking the existing user
        const userExist = await userModel.findOne({
            email: data.email
        })

        if (userExist) {
            throw new Error('User Already Exists');
        }

        if (!utils.validatePassword(data.password)) {
            throw new Error('Password must contain minimum 8 characters, uppercase, lowercase, number and special character');
        }

        const user = await userModel.create({
            firstName: data?.firstname,
            lastName: data?.lastname,
            email: data.email,
            phoneNumber: data.phonenumber,
            password: await utils.hashPassword(data.password),
            otp: utils.generateOtp(),
            otpExpiry: Date.now() + 10 * 60 * 1000,
        });

        if(user){
           await sendMail.sendOtpMail(data.email, user.otp);
        }
        return user;
    }
    catch (err) {
        throw new Error(err.message);
    }
}

module.exports = {
    registerUser
};