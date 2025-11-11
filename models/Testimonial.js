const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    company: {
        type: String,
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
    photo: {
        type: String, // URL to uploaded photo
    },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
