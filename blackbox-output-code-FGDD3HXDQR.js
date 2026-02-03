const Quotation = require('../models/Quotation');

exports.createQuotation = async (req, res) => {
  const { clientName, projectName, items } = req.body;
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const gst = 18;
  const grandTotal = subtotal * (1 + gst / 100);
  const quotationNumber = `QUO-${Date.now()}`;
  const amountInWords = numberToWords(grandTotal); // Implement utility

  const quotation = new Quotation({ quotationNumber, clientName, projectName, items, subtotal, gst, grandTotal, amountInWords });
  await quotation.save();
  res.status(201).json(quotation);
};

exports.getQuotations = async (req, res) => {
  const quotations = await Quotation.find();
  res.json(quotations);
};

// Add update/delete similarly