const express = require('express');
const Contact = require('../models/Contact');
const Settings = require('../models/Settings');
const nodemailer = require('nodemailer');

const router = express.Router();

// Submit contact form
router.post('/', async (req, res) => {
    const { name, email, subject, message } = req.body;

    try {
        const contact = new Contact({ name, email, subject, message });
        await contact.save();

        // Get settings for owner's email
        const settings = await Settings.findOne();
        if (settings && settings.contactEmail) {
            // Create transporter
            const transporter = nodemailer.createTransport({
                service: 'gmail', // or your email service
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });

            // Email options
            const mailOptions = {
                from: email,
                to: settings.contactEmail,
                subject: `New Contact Form Submission: ${subject}`,
                html: `
                    <h3>New Contact Form Message</h3>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Subject:</strong> ${subject}</p>
                    <p><strong>Message:</strong></p>
                    <p>${message}</p>
                `
            };

            // Send email
            await transporter.sendMail(mailOptions);
        }

        res.json({ message: 'Message sent successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all contacts (protected)
router.get('/', require('../middleware/auth'), async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
