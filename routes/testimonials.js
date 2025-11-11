const express = require('express');
const Testimonial = require('../models/Testimonial');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all testimonials
router.get('/', async (req, res) => {
    try {
        const testimonials = await Testimonial.find().sort({ createdAt: -1 });
        res.json(testimonials);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create testimonial (protected)
router.post('/', auth, async (req, res) => {
    const { name, company, text, photo } = req.body;
    
    try {
        const testimonial = new Testimonial({ name, company, text, photo });
        await testimonial.save();
        res.json(testimonial);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update testimonial (protected)
router.put('/:id', auth, async (req, res) => {
    const { name, company, text, photo } = req.body;
    
    try {
        const testimonial = await Testimonial.findByIdAndUpdate(
            req.params.id,
            { name, company, text, photo },
            { new: true }
        );
        if (!testimonial) {
            return res.status(404).json({ message: 'Testimonial not found' });
        }
        res.json(testimonial);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete testimonial (protected)
router.delete('/:id', auth, async (req, res) => {
    try {
        const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
        if (!testimonial) {
            return res.status(404).json({ message: 'Testimonial not found' });
        }
        res.json({ message: 'Testimonial deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
