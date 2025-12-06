const mongoose = require('mongoose');
const hashPassword = require('../Hooks/Auth/HashPassword');
const comparePassword = require('../Hooks/Auth/ComparePassword');
const generateJWT = require('../Hooks/Auth/GenerateJWT');

const UserSchema = new mongoose.Schema({
    fname: {
        type: String,
        required: true,
        trim:true
    },
    lname: {
        type: String,
        required: true,
        trim:true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    birthday: {
        type: Date,
        required: true
    }
},
{
  timestamps: true
});


hashPassword(UserSchema);
comparePassword(UserSchema);
generateJWT(UserSchema);



module.exports = mongoose.model("User", UserSchema);
