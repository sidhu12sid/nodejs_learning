const userService = require('../services/userService');


const register = async (req, res) => {
    try {
        const result = await userService.registerUser(req.body);
    }
    catch (err) {
        throw new Error(err.message);
    }
}


module.exports = {
    register
}