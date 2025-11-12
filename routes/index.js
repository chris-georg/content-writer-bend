const express = require('express');
const router = express.Router();

// Import routes
const adminRoutes = require('./admin');
const serviceRoutes = require('./services');
const projectRoutes = require('./projects');
const testimonialRoutes = require('./testimonials');
const settingsRoutes = require('./settings');
const contactRoutes = require('./contact');
const uploadRoutes = require('./uploads');

// Use routes
router.use('/admin', adminRoutes);
router.use('/services', serviceRoutes);
router.use('/projects', projectRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/settings', settingsRoutes);
router.use('/contact', contactRoutes);
router.use('/uploads', uploadRoutes);

module.exports = router;
