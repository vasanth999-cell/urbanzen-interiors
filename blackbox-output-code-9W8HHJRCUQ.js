const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: String,
  category: String,
  unitPrice: Number
});

module.exports = mongoose.model('Item', itemSchema);