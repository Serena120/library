const express = require("express");
const app = express();
const authRoutes = require("./routes/authRoutes");
const booksRoutes = require("./routes/booksRoute");
const adminRoutes = require("./routes/adminRoutes");
const mongoose = require("mongoose");
require("dotenv").config();
const path = require("path");
const cors = require("cors");
const corsOptions = { origin: "*" };

app.use("/uploads", express.static("uploads"));
app.use(cors(corsOptions));

app.use(express.json());

app.use(booksRoutes);

app.use(adminRoutes);

app.use(authRoutes);

app.use((err, req, res, next) => {
  console.log("------");
  console.log(err);
  res.status(400).json({ message: "Oops! Something went wrong." });
});

mongoose
  .connect(process.env.MONGO_URL)
  .then((result) => {
    app.listen(5000);
    console.log("database connected Successfully");
  })
  .catch((err) => {
    console.log(err);
  });
