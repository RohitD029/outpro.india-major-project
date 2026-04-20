const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['web-development', 'mobile-app', 'ui-ux-design', 'cloud-solutions', 'custom-software', 'digital-strategy'],
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000,
  },
  shortDescription: {
    type: String,
    maxlength: 200,
  },
  client: {
    type: String,
    trim: true,
  },
  technologies: [{
    type: String,
    trim: true,
  }],
  images: [{
    type: String,
  }],
  liveUrl: {
    type: String,
  },
  kpis: [{
    label: String,
    value: String,
  }],
  featured: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
