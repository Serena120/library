import axios from "axios";
const config = { headers: { Authorization: localStorage.getItem("jwtoken") } };

export const getAllBooks = async (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  const response = await axios.get(
    `http://localhost:5000/books?${params}`,
    config
  );
  const data = response.data.books;
  return data;
};

export const getBookDetails = async (bookId) => {
  const response = await axios.get(`http://localhost:5000/books/${bookId}`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("jwtoken"),
    },
  });
  const data = response.data;
  return data;
};

export const issueBook = async (bookId) => {
  const response = await axios.post(
    `http://localhost:5000/books/issue/${bookId}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("jwtoken"),
      },
    }
  );
  const data = response.data;
  console.log(data);
  return data;
};

export const getIssuedBooksByUser = async () => {
  const response = await axios.get(`http://localhost:5000/user/issued-books`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("jwtoken"),
    },
  });

  const data = response.data.IssuedBooks;
  console.log(data);
  return data;
};
