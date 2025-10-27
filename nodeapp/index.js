// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// const bookRoutes = require("./routes/bookRoutes");
// const reviewRoutes = require("./routes/reviewRoutes");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // mount routes
// app.use("/books", bookRoutes);
// app.use("/reviews", reviewRoutes);

// // DB connect
// const mongoURL = "mongodb://127.0.0.1:27017/books";
// mongoose
//   .connect(mongoURL, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("MongoDB connection error:", err));

// module.exports = app;

// // start server only if not in test mode
// if (require.main === module) {
//   const PORT = 8080;
//   app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// }

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const bookRoutes = require("./routes/bookRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

// ✅ Enable CORS for frontend test environment
app.use(
  cors({
    origin: "https://8081-your-environment.premiumproject.examly.io",
    methods: ["GET", "POST", "DELETE"]
  })
);

app.use(bodyParser.json());

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/reviews", reviewRoutes);

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/books", {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

module.exports = app;

// Start server
if (require.main === module) {
  const PORT = 8080;
  app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
}

