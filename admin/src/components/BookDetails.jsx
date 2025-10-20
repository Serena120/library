import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBookDetails, getIssuedBooksById } from "../Api";
import Header from "./Header";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [issuedBy, setIssuedBy] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      const book = await getBookDetails(id);
      setBook(book.data.book);
      console.log(book);
    };
    fetchBook();
  }, [id]);

  useEffect(() => {
    const fetchBooksIssuedById = async () => {
      const books = await getIssuedBooksById(id);
      setIssuedBy(books);
    };
    fetchBooksIssuedById();
  }, [id]);

  return (
    <>
      <Header />
      <div>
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
            <p>Id: {book?._id}</p>
            <p>books available: {book?.quantity}</p>
          </div>
        </div>
        <div className="text-slate-700 font-merriweather p-5 gap-4">
          <div className="flex flex-col gap-2 w-full">
            <p className="font-semibold">Issued by:</p>
            {issuedBy?.length == 0 ? (
              <div className="border-1 rounded-sm p-2">
                <p className="font-poppins">
                  {" "}
                  Haven't been issued by anyone yet{" "}
                </p>
              </div>
            ) : (
              issuedBy?.map((user) => (
                <div
                  className="border-1 rounded-sm p-2"
                  key={user.issuedBy.userId}
                >
                  <p>
                    <span className="font-semibold text-slate-800 font-poppins">
                      userId:{" "}
                    </span>{" "}
                    {user.issuedBy.userId}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800 font-poppins">
                      username:{" "}
                    </span>
                    {user.issuedBy.username}
                  </p>
                  <p className="font-poppins text-[15px]">
                    <span className="font-semibold text-slate-800 font-poppins">
                      Issued on:{" "}
                    </span>
                    {user.issuedOn.split("T").slice(0, 1)}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BookDetails;
