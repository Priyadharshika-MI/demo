// import Review from "../models/Review.js";

// // Create Review
// export const createReview = async (req, res) => {
//   try {
//     const review = await Review.create(req.body);
//     res.status(201).json(review);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// // Get Reviews by Book ID
// export const getReviews = async (req, res) => {
//   try {
//     const { bookId } = req.query;
//     const reviews = await Review.find({ bookId });
//     res.status(200).json(reviews);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

const Review = require("../models/Review");

// Create Review
exports.createReview = async (req, res) => {
  try {
    const { bookId, reviewText, rating } = req.body;
    const review = new Review({ bookId, reviewText, rating });
    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get Reviews by Book ID
exports.getReviews = async (req, res) => {
  try {
    const { bookId } = req.query;
    const reviews = await Review.find({ bookId });
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

