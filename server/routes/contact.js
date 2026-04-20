const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');

const router = express.Router();

// POST /api/contact — Submit a contact form
router.post('/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    body('phone').optional().trim(),
    body('company').optional().trim(),
    body('service').optional().isIn(['web-development', 'mobile-apps', 'ui-ux-design', 'cloud-solutions', 'custom-software', 'digital-strategy', 'other']),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const contact = new Contact(req.body);
      await contact.save();

      res.status(201).json({
        success: true,
        message: 'Thank you! We\'ll get back to you within 24 hours.',
        data: contact,
      });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to submit form. Please try again.' });
    }
  }
);

// GET /api/contact — Get all contacts (admin)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
