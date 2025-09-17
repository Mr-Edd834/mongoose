// Import mongoose
const mongoose = require('mongoose');

// Define Person Schema
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Name is required
    trim: true // Remove whitespace from both ends
  },
  age: {
    type: Number,
    min: 0, // Age cannot be negative
    max: 120 // Reasonable maximum age
  },
  favoriteFoods: {
    type: [String], // Array of strings
    default: [] // Default to empty array
  },
  createdAt: {
    type: Date,
    default: Date.now // Set creation date automatically
  }
});

// Export Person model
module.exports = mongoose.model('Person', personSchema);