import React, { useEffect, useState } from "react";
import { getBookDetails } from "../Api";
import { useParams } from "react-router-dom";
import axios from "axios";
import Header from "./Header";

const Book = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [isIssued, setIsIssued] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      const book = await getBookDetails(id);
      setBook(book.data.book);
      setIsIssued(book.data.isIssued);
    };
    fetchBook();
  }, [id]);

  const handleIssueBook = async () => {
    console.log("working issue");
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("jwtoken"),
      },
    };
    try {
      console.log("local storage:", localStorage.getItem("jwtoken"));

      const res = await axios.post(
        `http://localhost:5000/books/issue/${id}`,
        {},
        config
      );

      if (res.status === 201) {
        console.log("issued Successfully");
        setIsIssued(true);
      } else {
        console.log("something went wrong");
      }
    } catch (error) {
      console.log("error:", error.message);
    }
  };

  const handleReturnBook = async () => {
    console.log("return working");
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: localStorage.getItem("jwtoken"),
      },
    };
    try {
      console.log("local storage:", localStorage.getItem("jwtoken"));

      const res = await axios.post(
        `http://localhost:5000/books/return/${id}`,
        {},
        config
      );

      if (res.status === 200) {
        console.log("returned Successfully");
        setIsIssued(false);
      } else {
        console.log("something went wrong");
      }
    } catch (error) {
      console.log("error:", error.response.data.message);
    }
  };

  return (
    <>
      <Header />
      <div className="text-slate-700 font-merriweather p-5 flex gap-4">
        <img
          src={
            book?.image
              ? book.image.startsWith("/uploads/")
                ? `http://localhost:5000${book.image}`
                : book.image
              : "https://raketcontent.com/large_raket_file_m_Hg3eqi_Xu6_1f9359af66.jpeg"
          }
          className="h-100"
        />
        <div className="flex flex-col gap-2 ">
          <p className="text-5xl text-slate-950">{book?.bookName}</p>
          <p className="text-2xl">{book?.author}</p>
          <p>books available: {book?.quantity}</p>
          <div
            className="bg-slate-700 border rounded-sm w-fit text-white p-2 cursor-pointer"
            onClick={() => (isIssued ? handleReturnBook() : handleIssueBook())}
          >
            {isIssued === true ? "Return Book" : "Issue Book"}
          </div>
        </div>
      </div>
    </>
  );
};

export default Book;
