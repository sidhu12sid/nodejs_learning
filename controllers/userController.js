const userService = require('../services/userService');


const register = async (req, res) => {
    try {
        const result = await userService.registerUser(req.body);
        res.status(201).json({
            success: true,
            message: 'An otp is sent to your registered email'
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
}


module.exports = {
    register
}