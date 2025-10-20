import React, { useEffect, useState } from "react";
import { getAllBooks } from "../Api";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import { MdModeEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";

const Update = () => {
  const [books, setBooks] = useState([]);
  const Navigate = useNavigate();

  useEffect(() => {
    const getBooks = async () => {
      const books = await getAllBooks();
      setBooks(books);
    };
    getBooks();
  }, []);

  const handleDelete = async (bookId) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("librarian jwtoken"),
      },
    };
    // e.preventDefault();
    console.log(bookId);
    if (window.confirm("Are you sure you want to delete this book?")) {
      const res = await axios.delete(
        `http://localhost:5000/books/${bookId}`,
        config
      );
      if (res.status === 200) {
        console.log("deleted successfully!");
        Navigate("/deleted-books");
      } else {
        console.log("error");
      }
    } else {
      console.log("cancel");
    }
  };

  return (
    <>
      <Header />
      <div className="  h-[90vh] w-screen flex justify-center items-center">
        <div className="grid h-full  overflow-y-auto grid-cols-3 text-olivewood gap-4 p-4">
          {books.map((book) => (
            // <Link to={`/books/${book._id}`} key={book._id}>
            <div
              key={book._id}
              className="  w-full h-full border border-slate-700 p-4 rounded-sm cursor-pointer bg-slate-50 shadow-sm shadow-violet-200"
            >
              <div className="flex gap-4">
                <img
                  src={
                    book.image
                      ? book.image.startsWith("/uploads/")
                        ? `http://localhost:5000${book.image}`
                        : book.image
                      : "https://raketcontent.com/large_raket_file_m_Hg3eqi_Xu6_1f9359af66.jpeg"
                  }
                  className="h-30 border-transparent rounded-sm"
                />

                <div className="flex flex-col justify-between font-poppins">
                  <p className="font-semibold text-[15px]">{book._id}</p>
                  <p className="font-semibold font-merriweather text[16px]">
                    {book.bookName}
                  </p>
                  <p className="text-gray-600 text-[14px]">{book.author}</p>
                  <div className="flex gap-2 mt-2">
                    <button
                      className="bg-slate-800 w-fit p-1 border rounded-sm text-white cursor-pointer text-[14px]"
                      onClick={() => Navigate(`/edit/${book._id}`)}
                    >
                      <MdModeEdit className="size-4.5" />
                    </button>
                    <button
                      className="bg-slate-800 p-1 scroll-px-1.5 border rounded-sm text-white cursor-pointer text-[14px]"
                      onClick={() => handleDelete(book._id)}
                    >
                      <RiDeleteBin6Fill className="size-4.5 " />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Update;
