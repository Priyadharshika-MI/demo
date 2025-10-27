// const express = require("express");
// const router = express.Router();
// const Review = require("../models/Review");

// // POST /reviews --> add new review (expect 201)
// router.post("/", async (req, res) => {
//   try {
//     const { bookId, reviewText, rating } = req.body;
//     const review = new Review({ bookId, reviewText, rating });
//     const saved = await review.save();
//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // GET /reviews?bookId=xxx
// router.get("/", async (req, res) => {
//   try {
//     const { bookId } = req.query;
//     const reviews = await Review.find({ bookId });
//     res.status(200).json(reviews);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const { createReview, getReviews } = require("../controllers/reviewController");

router.post("/", createReview);
router.get("/", getReviews);

module.exports = router;

