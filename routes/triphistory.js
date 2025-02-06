const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/travelbud");
const tripSchema = new mongoose.Schema({
  tripName: { type: String, required: true },
  participants: [
    {
      name: { type: String, required: true },
      amount: { type: Number, required: true },
    },
  ],
  result: { type: String, required: true }, // Computed result, e.g., "Alice pays Bob $50"
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Trip', tripSchema);
