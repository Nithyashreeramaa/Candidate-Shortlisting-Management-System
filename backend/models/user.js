
const mongoose = require('mongoose');

const { Schema } = mongoose;

const UserSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        passwordHash: {
            type: String,
            required: true
        },

        role: {
            type: String,
            required: true,
            enum: ['RECRUITER', 'HR']
        }
    },
    {
        timestamps: true
    }
);

module.exports =
    mongoose.models.User ||
    mongoose.model('User', UserSchema);


