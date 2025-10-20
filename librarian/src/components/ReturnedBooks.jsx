import React, { useEffect, useState } from "react";
import { getAllReturnedBooks } from "../Api";
import { Link, useNavigate } from "react-router-dom";
import Header from "./Header";

const ReturnedBooks = () => {
  const [returnedBooks, setReturnedBooks] = useState([]);
  const [searchUser, setSearchUser] = useState("");
  const [searchUserId, setSearchUserId] = useState("");
  const [searchBookName, setSearchBookName] = useState("");
  const [searchBookId, setSearchBookId] = useState("");
  const Navigate = useNavigate();

  useEffect(() => {
    const getReturnedBooks = async () => {
      const returnedBooks = await getAllReturnedBooks();
      setReturnedBooks(returnedBooks);
    };
    getReturnedBooks();
  }, []);

  console.log(returnedBooks);

  return (
    <>
      <Header />
      <div className=" h-[90vh] w-screen flex flex-col">
        <div className="flex flex-col h-full overflow-y-auto text-gray-600 gap-4 p-4">
          {returnedBooks?.map((book) => (
            <Link to={`/books/${book.issuedBook._id}`} key={book._id}>
              <div className="flex gap-4 justify-start w-full h-full border border-slate-700 p-4 rounded-sm cursor-pointer bg-slate-50 shadow-sm shadow-violet-200">
                <img
                  src={
                    book.issuedBook.image
                      ? book.issuedBook.image.startsWith("/uploads/")
                        ? `http://localhost:5000${book.issuedBook.image}`
                        : book.issuedBook.image
                      : "https://raketcontent.com/large_raket_file_m_Hg3eqi_Xu6_1f9359af66.jpeg"
                  }
                  className="h-44 border-transparent rounded-sm"
                />
                <div className="flex flex-col gap-1 mt-[2px]">
                  <p className=" font-poppins text-[15px] text-800 text-gray-600">
                    <span className="font-semibold text-slate-800">
                      bookId :{" "}
                    </span>
                    {book.issuedBook.bookId}
                  </p>
                  <p className="font-merriweather text-[16px]">
                    <span className="font-semibold text-slate-800 font-poppins">
                      name :{" "}
                    </span>
                    {book.issuedBook.bookName}
                  </p>
                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold text-slate-800">
                      author :{" "}
                    </span>
                    {book.issuedBook.author}
                  </p>

                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold">Issued by [userId] : </span>
                    {book.issuedBy.userId}
                  </p>

                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold">
                      Issued by [username] :{" "}
                    </span>
                    {book.issuedBy.username}
                  </p>

                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold">Issued On : </span>
                    {book.issuedOn}
                  </p>

                  <p className="text-gray-700 font-poppins text-[14px]">
                    <span className="font-semibold">Due On : </span>
                    {book.dueDate}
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

export default ReturnedBooks;
