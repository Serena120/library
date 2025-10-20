import axios from "axios";
const config = {
  headers: { Authorization: localStorage.getItem("librarian jwtoken") },
};

export const getAllBooks = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const response = await axios.get(
    `http://localhost:5000/books?${params}`,
    config
  );
  const data = response.data.books;
  return data;
};

//api for getting author names:

export const getAuthors = async () => {
  const response = await axios.get("http://localhost:5000/authors", config);
  const data = response.data;
  return data;
};

//users
export const getAllUsers = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const response = await axios.get(
    `http://localhost:5000/users?${params}`,
    config
  );
  const data = response.data.users;
  return data;
};

export const getAllIssuedBooks = async () => {
  const response = await axios.get(
    `http://localhost:5000/issued-books`,
    config
  );
  const data = response.data.issuedBooks;
  return data;
};

export const getAllReturnedBooks = async () => {
  const response = await axios.get(
    "http://localhost:5000/returned-books",
    config
  );
  const data = response.data.returnedBooks;
  return data;
};

export const getBookDetails = async (bookId) => {
  const response = await axios.get(`http://localhost:5000/books/${bookId}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("librarian jwtoken"),
    },
  });
  const data = response.data;
  return data;
};

export const getDeletedBooksData = async () => {
  const response = await axios.get(`http://localhost:5000/deleted-books`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("librarian jwtoken"),
    },
  });
  const data = response.data.deletedBooks;
  return data;
};

export const getIssuedBooksById = async (id) => {
  const response = await axios.get(`http://localhost:5000/issuedBooks/${id}`, {
    headers: {
      Authorization: localStorage.getItem("librarian jwtoken"),
    },
  });

  const data = response.data.booksIssuedById;
  return data;
};
