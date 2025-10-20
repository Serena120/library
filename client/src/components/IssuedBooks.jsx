import React, { useEffect, useState } from "react";
import { getIssuedBooksByUser } from "../Api";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";

const IssuedBooks = () => {
  const [books, setBooks] = useState([]);
  const Navigate = useNavigate();

  useEffect(() => {
    const getBooks = async () => {
      const books = await getIssuedBooksByUser();
      setBooks(books);
    };
    getBooks();
  }, []);

  // console.log(books[0].issuedBook.bookId);

  return (
    <>
      <Header />
      <div className=" h-[90vh] w-screen flex justify-center items-center">
        <div className="flex flex-col h-full w-[75vw] overflow-y-auto grid-cols-3 text-olivewood gap-4 p-4">
          {books?.map((book) => (
            <Link
              to={`/books/${book?.issuedBook._id}`}
              key={book?.issuedBook._id}
            >
              <div className="flex gap-4 justify-start w-full h-full border border-slate-700 p-4 rounded-sm cursor-pointer bg-slate-50 shadow-sm shadow-violet-200">
                <img
                  src={
                    book?.issuedBook.image
                    // ? book.image
                    // : "https://raketcontent.com/large_raket_file_m_Hg3eqi_Xu6_1f9359af66.jpeg"
                  }
                  className="h-30 border-transparent rounded-sm"
                />
                <div className="flex flex-col gap-1 mt-[2px]">
                  <p className="font-semibold font-poppins text-[15px]">
                    <span className="font-semibold text-slate-950">
                      Book id:{" "}
                    </span>
                    {book?.issuedBook.bookId}
                  </p>
                  <p className="font-semibold font-merriweather text-[16px]">
                    {book?.issuedBook.bookName}
                  </p>
                  <p className="text-gray-600 font-poppins text-[14px]">
                    <span className="font-semibold text-slate-950">
                      author:{" "}
                    </span>
                    {book?.issuedBook.author}
                  </p>
                  <p className="text-gray-600 font-poppins text-[14px]">
                    <span className="font-semibold text-slate-950">
                      issued on:{" "}
                    </span>
                    {book?.issuedOn.split("T").slice(0, 1)}
                  </p>
                  <p className="text-gray-600 font-poppins text-[14px]">
                    <span className="font-semibold text-slate-950">
                      Due on:{" "}
                    </span>
                    {book?.dueDate.split("T").slice(0, 1)}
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

export default IssuedBooks;
