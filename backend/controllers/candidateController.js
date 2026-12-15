
const Candidate = require('../models/candidate');

// 1. Create a new candidate
const createCandidate = async (req, res, next) => {
    try {
        const {
            name,
            email,
            phone,
            skills,
            experience,
            appliedFor
        } = req.body;

        const candidate = await Candidate.create({
            name,
            email,
            phone,
            skills,
            experience,
            appliedFor,
            status: 'APPLIED',
            statusHistory: []
        });

        res.status(201).json({
            success: true,
            message: 'Candidate created successfully',
            data: candidate
        });

    } catch (err) {
        next(err);
    }
};


// 2. Get all candidates
const getCandidates = async (req, res, next) => {
    try {
        const candidates = await Candidate.find();

        res.status(200).json({
            success: true,
            count: candidates.length,
            data: candidates
        });

    } catch (err) {
        next(err);
    }
};


// 3. Get candidate by ID
const getCandidateById = async (req, res, next) => {
    try {
        const candidate = await Candidate.findById(req.params.id);

        if (!candidate) {
            const err = new Error('Candidate not found');
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json({
            success: true,
            data: candidate
        });

    } catch (err) {
        next(err);
    }
};


// 4. Update candidate details
const updateCandidate = async (req, res, next) => {
    try {
        const allowedFields = [
            'name',
            'email',
            'phone',
            'skills',
            'experience',
            'appliedFor'
        ];

        const updates = {};

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const candidate = await Candidate.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!candidate) {
            const err = new Error('Candidate not found');
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json({
            success: true,
            message: 'Candidate updated successfully',
            data: candidate
        });

    } catch (err) {
        next(err);
    }
};

const updateCandidateStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        // Check requested status
        if (!['SHORTLISTED', 'REJECTED'].includes(status)) {
            const err = new Error('Invalid candidate status');
            err.statusCode = 400;
            throw err;
        }

        // Find candidate
        const candidate = await Candidate.findById(req.params.id);

        if (!candidate) {
            const err = new Error('Candidate not found');
            err.statusCode = 404;
            throw err;
        }

        // Enforce strict status workflow
        if (candidate.status !== 'APPLIED') {
            const err = new Error(
                'Status can only be changed from APPLIED'
            );
            err.statusCode = 400;
            throw err;
        }

        // Store previous status
        const oldStatus = candidate.status;

        // Update status
        candidate.status = status;

        // Maintain status history
        candidate.statusHistory.push({
            fromStatus: oldStatus,
            toStatus: status,
            changedBy: req.user.id,
            changedAt: new Date()
        });

        await candidate.save();

        res.status(200).json({
            success: true,
            message: 'Candidate status updated successfully',
            data: candidate
        });

    } catch (err) {
        next(err);
    }
};



// Export controllers
module.exports = {
    createCandidate,
    getCandidates,
    getCandidateById,
    updateCandidate,
    updateCandidateStatus
};
