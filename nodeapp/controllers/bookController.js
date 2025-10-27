// import Book from "../models/Book.js";
// import Review from "../models/Review.js";

// // Create Book
// export const createBook = async (req, res) => {
//   try {
//     const book = await Book.create(req.body);
//     res.status(201).json(book);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// // Get All Books with Average Rating
// export const getAllBooks = async (req, res) => {
//   try {
//     const books = await Book.find();

//     const updatedBooks = await Promise.all(
//       books.map(async (book) => {
//         const reviews = await Review.find({ bookId: book._id });
//         if (reviews.length > 0) {
//           const avg =
//             reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
//           return {
//             ...book.toObject(),
//             description: `${book.description} | Avg Rating: ${avg.toFixed(2)}`,
//           };
//         }
//         return book;
//       })
//     );

//     res.status(200).json(updatedBooks);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

const Book = require("../models/Book");
const Review = require("../models/Review");

// Create a new book
exports.createBook = async (req, res) => {
  try {
    const { title, author, genre, description } = req.body;
    const book = new Book({ title, author, genre, description });
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all books with average rating
exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    const updatedBooks = await Promise.all(
      books.map(async (book) => {
        const reviews = await Review.find({ bookId: book._id });
        let avg = 0;
        if (reviews.length > 0) {
          avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
        }
        return {
          id: book._id,
          title: book.title,
          author: book.author,
          genre: book.genre,
          description: book.description,
          averageRating: reviews.length > 0 ? parseFloat(avg.toFixed(1)) : 0
        };
      })
    );

    res.status(200).json(updatedBooks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



