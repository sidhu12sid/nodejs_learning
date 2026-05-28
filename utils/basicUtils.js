const bcrypt = require('bcryptjs');

const hashPassword = async (password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return hashedPassword;
}

const generateOtp = () => {
    return Math.floor(
        100000 + Math.random() * 900000
    );
};

module.exports = {
    hashPassword,
    generateOtp
};