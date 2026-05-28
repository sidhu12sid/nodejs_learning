const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

   firstName: {
      type: String,
      required: true
   },

   lastName: {
      type: String
   },

   email: {
      type: String,
      required: true,
      unique: true
   },

   phoneNumber: {
      type: String,
      required: true
   },

   password: {
      type: String,
      required: true
   },

   otp: {
      type: String
   },

   otpExpiry: {
      type: Date
   },

   isVerified: {
      type: Boolean,
      default: false
   },

   role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
   },

   isActive: {
      type: Boolean,
      default: true
   },

   lastLoginAt: {
      type: Date
   }

}, {
   timestamps: true
});

const User = mongoose.model(
   'User',
   userSchema
);

module.exports = User;