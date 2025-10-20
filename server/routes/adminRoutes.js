const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/roleMiddleware");
const {
  getUsers,
  getUserById,
  getIssuedBooks,
  getIssuedBooksById,
  getReturnedBooks,
} = require("../controllers/adminController");

router.get(
  "/issuedBooks/:bookId",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  getIssuedBooksById
);

router.get(
  "/users/:userId",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  getUserById
);

router.get(
  "/users",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  getUsers
);

// router.get(
//   "/librarians",
//   authenticateToken,
//   authorizeRoles("admin"),
//   getLibrarians
// );

router.get(
  "/issued-books",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  getIssuedBooks
);

router.get(
  "/returned-books",
  authenticateToken,
  authorizeRoles("admin", "librarian"),
  getReturnedBooks
);

module.exports = router;
