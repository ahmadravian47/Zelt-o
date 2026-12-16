const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
    },
    organizationNumber: {
        type: Number,
        unique: true,
    },
    tokenVersion: { type: Number, default: 0 },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
    githubId: {
        type: String,
        unique: true,
        sparse: true
    },
    appleId: {
        type: String,
        unique: true,
        sparse: true
    },

    resetPasswordToken: String,
    resetPasswordExpires: Date
});

const User = mongoose.model("User", userSchema);
module.exports = User;