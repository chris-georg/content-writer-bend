const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    businessName: {
        type: String,
        default: 'WriterName',
    },
    contactEmail: {
        type: String,
    },
    phone: {
        type: String,
    },
    location: {
        type: String,
    },
    schedulerLink: {
        type: String,
    },
    ctaText: {
        type: String,
        default: 'View My Work',
    },
    ctaLink: {
        type: String,
        default: '#portfolio',
    },
    aboutBio: {
        type: String,
    },
    aboutImage: {
        type: String,
    },
    socialFacebook: {
        type: String,
    },
    socialTwitter: {
        type: String,
    },
    socialLinkedin: {
        type: String,
    },
    socialInstagram: {
        type: String,
    },
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
