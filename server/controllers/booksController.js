const Book = require("../models/booksModel");
const IssuedBook = require("../models/issuedModel");
const moment = require("moment");
const fs = require("fs");
const s3 = require("../config/s3Client");
const { PutObjectCommand } = require("@aws-sdk/client-s3");

const addNewBook = async (req, res) => {
  try {
    const { bookName, author, quantity } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No file Uploaded" });
    }

    const existingBook = await Book.findOne({
      bookName,
      author,
    });

    if (existingBook) {
      return res.status(400).json({ message: "Book already exists" });
    }

    if (quantity == 0) {
      return res.status(400).json({ message: "Quantity cannot be 0!" });
    }

    const s3FileName = `books/${Date.now()}_${req.file.filename}`;
    const fileContent = fs.readFileSync(req.file.path);

    const s3Params = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: s3FileName,
      Body: fileContent,
      ContentType: req.file.mimetype,
    };

    // //uploading the file to s3
    await s3.send(new PutObjectCommand(s3Params));

    // //delete the file from local after upload
    fs.unlinkSync(req.file.path);

    const imageUrl = `https://x2.learning.vtour.tech/${s3FileName}`;

    const book = await Book.create({
      bookName: bookName,
      author: author,
      image: imageUrl,
      quantity: quantity,
    });

    return res.status(200).json({ message: "Book added successfully!", book });
  } catch (error) {
    console.log("error:", error);
  }
};

//get all books
const getAllBooks = async (req, res) => {
  try {
    const { author, bookName } = req.query;
    const query = { isDeleted: false };

    if (author) query.author = author;

    if (bookName) query.bookName = { $regex: new RegExp(bookName, "i") };

    const books = await Book.find(query).sort({ createdAt: -1 });

    res.status(200).json({ books });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch books" });
  }
};

//get a specific book by its Id
const getBookById = async (req, res) => {
  try {
    const bookId = req.params.bookId;
    const { userId } = req.user;
    const book = await Book.findOne({ _id: bookId });

    if (!book) return res.status(404).json({ message: "Book not found" });

    let isIssued = false;

    if (userId) {
      const existing = await IssuedBook.findOne({
        issuedBook: bookId,
        "issuedBy.userId": userId,
        isReturned: false,
      }).populate("issuedBook");

      isIssued = !!existing; //not null
    }

    return res
      .status(200)
      .json({ message: "Book found", data: { book, isIssued } });
  } catch (error) {
    return res.status(400).json({ message: "Invalid book Id" });
  }
};

const getAllAuthors = async (req, res) => {
  try {
    const books = await Book.find({ isDeleted: false }).select("author");
    const authors = [...new Set(books.map((book) => book.author))];

    res.status(200).json({ authors });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to fetch books" });
  }
};

//delete a book
const deleteBook = async (req, res) => {
  const bookId = req.params.bookId;
  const { userId, username } = req.user;
  try {
    // const book = await Book.findOneAndUpdate(
    //   bookId,
    //   {
    //     isDeleted: true,
    //     deletedBy: {
    //       username: username,
    //       userId: userId,
    //     },
    //   },
    //   { new: true }
    // );

    const deletedBook = await Book.updateOne(
      { _id: bookId },
      {
        $set: {
          isDeleted: true,
          deletedBy: {
            username: username,
            userId: userId,
          },
        },
      }
    );
    // if (!book)
    //   return res.status(404).json({ message: "Can't delete, Book not found" });
    return res
      .status(200)
      .json({ message: "Book deleted successfully!", data: deletedBook });
  } catch (error) {
    return res.status(400).json({ message: "error deleting the book" });
  }
};

const getDeletedBooks = async (req, res) => {
  const query = { isDeleted: true };

  const deletedBooks = await Book.find(query).sort({
    createdAt: -1,
  });
  res.status(200).json({ deletedBooks });
};

//edit a book
const editBook = async (req, res) => {
  try {
    const bookId = req.params.bookId;
    const { bookName, author, quantity } = req.body;
    const updates = { bookName, author, quantity };

    const options = { runValidators: true, new: true };
    if (quantity == 0) {
      return res.status(400).json({ message: "Quantity cannot be 0!" });
    }

    if (req.file) {
      console.log("filename:", req.file.filename);
      const s3FileName = `books/${Date.now()}_${req.file.filename}`;
      const fileContent = fs.readFileSync(req.file.path);

      const s3Params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: s3FileName,
        Body: fileContent,
        ContentType: req.file.mimetype,
      };

      await s3.send(new PutObjectCommand(s3Params));

      fs.unlinkSync(req.file.path);
      const imageUrl = `https://x2.learning.vtour.tech/${s3FileName}`;
      updates.image = imageUrl;
    }

    const updatedBook = await Book.findOneAndUpdate(
      { _id: bookId },
      { $set: updates },
      options
    );

    return res
      .status(200)
      .json({ message: "Book updated successfully!", data: updatedBook });
  } catch (error) {
    return res
      .status(400)
      .json({ message: "error editing the book", error: error.message });
  }
};

//issue a book
const issueBook = async (req, res) => {
  console.log("you are authorized");
  const { bookId } = req.params;
  const { userId, username } = req.user;

  const bookExists = await Book.findOne({ _id: bookId, isDeleted: false });

  if (!bookExists)
    return res.status(404).json({ message: "book doesn't exist" });

  const alreadyIssued = await IssuedBook.findOne({
    "issuedBook.bookId": bookId,
    "issuedBy.userId": userId,
    isReturned: false,
  });

  if (alreadyIssued) {
    return res
      .status(403)
      .json({ message: "User can't issue the same book again" });
  }

  const book = await Book.findOneAndUpdate(
    { _id: bookId, quantity: { $gt: 0 } },
    { $inc: { quantity: -1 } },
    { new: true }
  );

  if (!book) {
    return res.status(404).json({ message: "book is currently unavailable" });
  }

  const issuedBook = await IssuedBook.create({
    issuedBook: book._id,
    issuedBy: {
      userId: userId,
      username: username,
    },
    issuedOn: moment().toISOString(),
    dueDate: moment().add(7, "days").toISOString(),
    isReturned: false,
  });

  res
    .status(201)
    .json({ message: "Book issued successfully!", data: issuedBook });
};

//return a book
const returnBook = async (req, res) => {
  const bookId = req.params.bookId;
  const { userId } = req.user;

  try {
    const returnedBook = await IssuedBook.findOneAndUpdate(
      {
        issuedBook: bookId,
        "issuedBy.userId": userId,
        isReturned: false,
      },
      { $set: { isReturned: true } },
      { new: true }
    ).populate("issuedBook");
    if (!returnedBook)
      return res.status(404).json({ message: "book not found" });
    else {
      const dueDate = returnedBook.dueDate;
      const returnedOn = moment().toISOString();
      const penalty =
        Math.max(0, moment(returnedOn).diff(dueDate, "days")) * 100;

      const book = await Book.findOneAndUpdate(
        { _id: bookId },
        {
          $inc: { quantity: 1 },
        }
      );

      res.status(200).json({
        message:
          penalty <= 0
            ? "Book returned successfully!"
            : "You have to pay a penalty of " + penalty + "/-",
        data: returnedBook,
      });
    }
  } catch (error) {
    res
      .status(400)
      .json({ message: "error returning the book", error: error.message });
  }
};

const getBooksIssuedByUserId = async (req, res) => {
  try {
    const IssuedBooks = await IssuedBook.find({
      "issuedBy.userId": req.user.userId,
      isReturned: false,
    }).populate("issuedBook");
    res.status(200).json({ IssuedBooks });
  } catch (error) {
    console.log("error:", error);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  getAllAuthors,
  addNewBook,
  deleteBook,
  editBook,
  issueBook,
  returnBook,
  getBooksIssuedByUserId,
  getDeletedBooks,
};
