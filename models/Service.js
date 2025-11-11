const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    icon: {
        type: String, // URL to icon image
    },
    price: {
        type: Number,
    },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
