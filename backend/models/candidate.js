
const mongoose = require('mongoose');

const { Schema } = mongoose;

// Embedded schema for status history
const StatusHistorySchema = new Schema(
    {
        fromStatus: {
            type: String,
            enum: ['APPLIED', 'SHORTLISTED', 'REJECTED'],
            required: true
        },

        toStatus: {
            type: String,
            enum: ['APPLIED', 'SHORTLISTED', 'REJECTED'],
            required: true
        },

        changedBy: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        changedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        _id: false
    }
);

// Main Candidate schema
const CandidateSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: true,
            trim: true
        },

        skills: {
            type: [String],
            default: []
        },

        experience: {
            type: Number,
            required: true,
            min: 0
        },

        appliedFor: {
            type: String,
            required: true,
            trim: true
        },

        status: {
            type: String,
            enum: ['APPLIED', 'SHORTLISTED', 'REJECTED'],
            default: 'APPLIED'
        },

        statusHistory: {
            type: [StatusHistorySchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports =
    mongoose.models.Candidate ||
    mongoose.model('Candidate', CandidateSchema);
