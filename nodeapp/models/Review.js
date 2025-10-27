// const mongoose = require("mongoose");

// const reviewSchema = new mongoose.Schema({
//   bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
//   reviewText: String,
//   rating: { type: Number, min: 1, max: 5, required: true }
// });

// module.exports = mongoose.model("Review", reviewSchema);

const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  reviewText: String,
  rating: { type: Number, min: 1, max: 5, required: true }
});

module.exports = mongoose.model("Review", reviewSchema);

