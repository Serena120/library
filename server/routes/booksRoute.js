const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/authMiddleware");
const {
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
} = require("../controllers/booksController");
const authorizeRoles = require("../middlewares/roleMiddleware");
const { upload } = require("../middlewares/uploadMiddleware");

//return a book
router.post(
  "/books/return/:bookId",
  authenticateToken,
  authorizeRoles("admin", "librarian", "user"),
  returnBook
);

// issue a book
router.post(
  "/books/issue/:bookId",
  authenticateToken,
  authorizeRoles("admin", "librarian", "user"),
  issueBook
);

// used route params to find book by id
router.get(
  "/books/:bookId",
  authenticateToken,
  authorizeRoles("admin", "librarian", "user"),
  getBookById
);

//add a new book
router.post(
  "/books/add",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  upload.single("image"),
  addNewBook
);

//editing a book
router.patch(
  "/books/:bookId",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  upload.single("image"),
  editBook
);

//deleting a book
router.delete(
  "/books/:bookId",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  deleteBook
);

router.get(
  "/deleted-books",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  getDeletedBooks
);

//to get author names:
router.get(
  "/authors",
  authenticateToken,
  authorizeRoles("admin", "librarian", "user"),
  getAllAuthors
);

//get list of all books
router.get(
  "/books",
  authenticateToken,
  authorizeRoles("admin", "librarian", "user"),
  getAllBooks
);

//get books issued by specific user
router.get(
  "/:userId/issued-books",
  authenticateToken,
  authorizeRoles("admin", "librarian", "user"),
  getBooksIssuedByUserId
);

module.exports = router;
