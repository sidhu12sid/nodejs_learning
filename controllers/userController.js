const userService = require('../services/userService');


const register = async(req, res) => {
 const result = await userService.registerUser(req.body);
}


module.exports = {
    register
}