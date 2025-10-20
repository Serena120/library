const Book = require("../models/booksModel");
const IssuedBook = require("../models/issuedModel");
const moment = require("moment");
const User = require("../models/userModel");
//get all users
const getUsers = async (req, res) => {
  const { _id, username } = req.query;
  const query = { role: "user" };

  if (username) query.username = { $regex: new RegExp(username, "i") };

  if (_id) query._id = _id;

  const users = await User.find(query);
  res.status(200).json({ users });
};

// const getLibrarians = async (req, res) => {
//   const librarians = await User.find({ role: "librarian" });
//   res.status(200).json({ librarians });
// };

//get a specific user by its Id
const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findOne({ _id: userId });
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ message: "User found", data: user });
  } catch (error) {
    return res.status(400).json({ message: "Invalid user Id" });
  }
};

//get all users
const getIssuedBooks = async (req, res) => {
  const { username, bookName } = req.query;
  const query = { isReturned: false };
  if (username) query.issuedBy.username = { $regex: new RegExp(username, "i") };
  if (bookName)
    query.issuedBook.bookName = { $regex: new RegExp(bookName, "i") };
  const issuedBooks = await IssuedBook.find(query)
    .populate("issuedBook")
    .sort({ createdAt: -1 });
  res.status(200).json({ issuedBooks });
};

const getReturnedBooks = async (req, res) => {
  const { author, bookName } = req.query;
  const query = { isReturned: true };
  if (author) query.author = author;
  if (bookName) query.bookName = { $regex: new RegExp(bookName, "i") };
  const returnedBooks = await IssuedBook.find(query)
    .populate("issuedBook")
    .sort({
      createdAt: -1,
    });
  res.status(200).json({ returnedBooks });
};

//to know which books were issued which user
//use the user id
const getIssuedBooksById = async (req, res) => {
  try {
    const { bookId } = req.params;
    if (!bookId) return res.status(404).json({ message: "book not found" });
    const booksIssuedById = await IssuedBook.find({
      issuedBook: bookId,
    }).populate("issuedBook");

    return res.status(200).json({ booksIssuedById });
  } catch (error) {
    return res.status(400).json({ message: "Invalid book Id" });
  }
};

module.exports = {
  getUsers,
  getUserById,
  getIssuedBooks,
  getIssuedBooksById,
  getReturnedBooks,
};
