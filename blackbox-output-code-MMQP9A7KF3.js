const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: String,
  defaultItems: [{ name: String, unitPrice: Number }]
});

module.exports = mongoose.model('Category', categorySchema);