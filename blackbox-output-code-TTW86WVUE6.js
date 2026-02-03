const mongoose = require('mongoose');

const quotationSchema = new mongoose.Schema({
  quotationNumber: { type: String, unique: true },
  clientName: String,
  projectName: String,
  date: { type: Date, default: Date.now },
  items: [{
    name: String,
    category: String,
    quantity: Number,
    unitPrice: Number,
    total: Number
  }],
  subtotal: Number,
  gst: { type: Number, default: 18 },
  grandTotal: Number,
  amountInWords: String
});

module.exports = mongoose.model('Quotation', quotationSchema);