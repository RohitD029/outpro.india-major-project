const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: 100,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
  },
  phone: {
    type: String,
    trim: true,
  },
  company: {
    type: String,
    trim: true,
  },
  service: {
    type: String,
    enum: ['web-development', 'mobile-apps', 'ui-ux-design', 'cloud-solutions', 'custom-software', 'digital-strategy', 'other'],
    default: 'other',
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    maxlength: 2000,
  },
  status: {
    type: String,
    enum: ['new', 'read', 'replied', 'archived'],
    default: 'new',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Contact', contactSchema);
