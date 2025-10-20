import React, { useEffect, useState } from "react";
import { getAllBooks } from "../Api";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [books, setBooks] = useState([]);
  const Navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("jwtoken");

    if (loggedIn) {
      Navigate("/");
      return;
    }
  }, []);

  useEffect(() => {
    const getBooks = async () => {
      const books = await getAllBooks();
      setBooks(books);
    };
    getBooks();
  }, []);

  return (
    <>
      <Header />
      <div className=" h-[90vh] w-screen flex justify-center items-center">
        <div className="grid h-full w-[75vw] overflow-y-auto grid-cols-3 text-olivewood gap-4 p-4">
          {books.map((book) => (
            <Link to={`/books/${book._id}`} key={book._id}>
              <div className="flex gap-4 justify-start w-full h-full border border-slate-700 p-4 rounded-sm cursor-pointer bg-slate-50 shadow-sm shadow-violet-200">
                <img
                  src={
                    book?.image
                      ? book.image.startsWith("/uploads/")
                        ? `http://localhost:5000${book.image}`
                        : book.image
                      : "https://raketcontent.com/large_raket_file_m_Hg3eqi_Xu6_1f9359af66.jpeg"
                  }
                  className="h-30 border-transparent rounded-sm"
                />
                <div className="flex flex-col gap-1 mt-[2px]">
                  <p className="font-semibold font-poppins text-[15px]">
                    {book._id}
                  </p>
                  <p className="font-semibold font-merriweather text-[16px]">
                    {book.bookName}
                  </p>
                  <p className="text-gray-600 font-poppins text-[14px]">
                    {book.author}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
