import React, { useEffect, useState } from "react";
import { getAllBooks, getAuthors } from "../Api";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const Navigate = useNavigate();

  useEffect(() => {
    const getBooks = async () => {
      const filters = {
        author: selectedAuthor,
        bookName: searchTerm,
      };
      const books = await getAllBooks(filters);
      setBooks(books);
    };
    getBooks();
  }, [selectedAuthor, searchTerm]);

  useEffect(() => {
    const getAllAuthors = async () => {
      const authors = await getAuthors();
      setAuthors(authors.authors);
    };
    getAllAuthors();
  }, []);

  return (
    <>
      <Header />
      <div className=" h-[90vh] w-screen flex ">
        <div className="p-4 w-full">
          <div className="mb-4 flex gap-4 flex-wrap items-center">
            <input
              type="text"
              placeholder="search by book name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border p-2 rounded"
            />

            <select
              value={selectedAuthor}
              onChange={(e) => setSelectedAuthor(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">All Authors</option>
              {authors.map((author) => (
                <option key={author} value={author}>
                  {author}
                </option>
              ))}
            </select>

            <div
              onClick={() => {
                setSearchTerm("");
                setSelectedAuthor("");
              }}
              className="cursor-pointer border flex justify-center items-center p-2 rounded-sm h-10 text-[15px] hover:bg-violet-200"
            >
              clear filters
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 overflow-y-auto max-h-[80vh] w-full">
            {books.map((book) => (
              <Link to={`/books/${book._id}`} key={book._id}>
                <div className="flex gap-4 border p-4 rounded bg-slate-50 shadow">
                  <img
                    src={
                      book.image
                        ? book.image.startsWith("/uploads/")
                          ? `http://localhost:5000${book.image}`
                          : book.image
                        : "https://raketcontent.com/large_raket_file_m_Hg3eqi_Xu6_1f9359af66.jpeg"
                    }
                    alt={book.bookName}
                    className="h-38 rounded"
                  />
                  <div className="flex flex-col justify-start ">
                    <p className="text-md font-semibold text-violet-950">
                      {book._id}
                    </p>
                    <p className="text-md font-bold">{book.bookName}</p>
                    <p className="text-sm text-gray-700">{book.author}</p>
                    <p className="text-sm text-gray-500">
                      Qty: {book.quantity}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Books;
