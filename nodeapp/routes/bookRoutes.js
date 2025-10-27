// const express = require("express");
// const router = express.Router();
// const Book = require("../models/Book");
// const Review = require("../models/Review");

// // POST /books  --> create new book (expect 201)
// router.post("/", async (req, res) => {
//   try {
//     const { title, author, genre, description } = req.body;
//     const book = new Book({ title, author, genre, description });
//     const saved = await book.save();
//     res.status(201).json(saved);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // GET /books  --> return all books with average rating added to description
// router.get("/", async (req, res) => {
//   try {
//     const books = await Book.find();

//     const result = [];
//     for (let book of books) {
//       const reviews = await Review.find({ bookId: book._id });
//       let avg = 0;
//       if (reviews.length > 0) {
//         avg =
//           reviews.reduce((sum, r) => sum + (r.rating || 0), 0) /
//           reviews.length;
//       }
//       const avgText = reviews.length > 0 ? ` Avg Rating: ${avg.toFixed(2)}` : "";
//       result.push({
//         _id: book._id,
//         title: book.title,
//         author: book.author,
//         genre: book.genre,
//         description: (book.description || "") + avgText
//       });
//     }

//     res.status(200).json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const { createBook, getAllBooks } = require("../controllers/bookController");

router.post("/", createBook);
router.get("/", getAllBooks);

module.exports = router;

