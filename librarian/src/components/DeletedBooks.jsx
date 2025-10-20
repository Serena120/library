import React, { useEffect, useState } from "react";
import { getDeletedBooksData } from "../Api";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";

const DeletedBooks = () => {
  const [deletedBooks, setDeletedBooks] = useState([]);
  const Navigate = useNavigate();

  useEffect(() => {
    const getDeletedBooks = async () => {
      const deletedBooks = await getDeletedBooksData();
      setDeletedBooks(deletedBooks);
    };
    getDeletedBooks();
  }, []);

  return (
    <>
      <Header />
      <div className="h-[90vh] w-screen ">
        <div className="flex flex-col h-full overflow-y-auto text-gray-600 gap-4 p-4">
          {deletedBooks.map((book) => (
            <Link to={`/books/${book._id}`} key={book._id}>
              <div className="flex gap-4 justify-start w-full h-full border border-slate-700 p-4 rounded-sm cursor-pointer bg-slate-50 shadow-sm shadow-violet-200">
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
                <div className="flex flex-col gap-1 mt-[2px]">
                  <p className=" font-poppins text-[15px] text-800 text-gray-600">
                    <span className="font-semibold text-slate-800">
                      bookId :{" "}
                    </span>
                    {book._id}
                  </p>
                  <p className="font-merriweather text-[16px]">
                    <span className="font-semibold text-slate-800 font-poppins">
                      name :{" "}
                    </span>
                    {book.bookName}
                  </p>
                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold text-slate-800">
                      author :{" "}
                    </span>
                    {book.author}
                  </p>

                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold">deleted by : </span>
                    {book.deletedBy.userId}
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

export default DeletedBooks;
