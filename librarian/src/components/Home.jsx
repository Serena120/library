import React, { useEffect, useState } from "react";
import {
  getAllBooks,
  getAllUsers,
  getAllIssuedBooks,
  getDeletedBooksData,
} from "../Api";
import Header from "./Header";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const Navigate = useNavigate();
  const [books, setBooks] = useState(null);
  const [users, setUsers] = useState(null);
  const [issuedBooks, setIssuedBooks] = useState(null);
  const [deletedBooks, setDeletedBooks] = useState(null);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("librarian jwtoken");
    if (!isLoggedIn) {
      Navigate("/login");
    }
  });
  useEffect(() => {
    const getBooks = async () => {
      const books = await getAllBooks();
      setBooks(books);
    };

    getBooks();
  }, []);

  useEffect(() => {
    const getUsers = async () => {
      const users = await getAllUsers();
      console.log(users[1]._id);
      setUsers(users);
    };
    getUsers();
  }, []);

  useEffect(() => {
    const getIssuedBooks = async () => {
      const issuedBooks = await getAllIssuedBooks();
      setIssuedBooks(issuedBooks);
      console.log(issuedBooks);
    };
    getIssuedBooks();
  }, []);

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
      <div className="w-[99vw] flex justify-center items-center font-poppins ">
        <div className="w-full">
          {/* <h1>Hello, Admin</h1> */}
          <div className="flex w-full gap-4 p-4">
            <div
              className="p-8 text-[18px] w-full border rounded-sm flex flex-col gap-2 justify-center items-center border-slate-700 cursor-pointer bg-slate-100 shadow-sm shadow-violet-200"
              onClick={() => Navigate("/users")}
            >
              <p className="text-5xl">{users?.length}</p>
              <p>Total Users</p>
            </div>
            <div
              className="p-8 text-[18px] w-full border rounded-sm flex flex-col gap-2 justify-center items-center border-slate-700 cursor-pointer bg-slate-100 shadow-sm shadow-violet-200"
              onClick={() => Navigate("/books")}
            >
              <p className="text-5xl">{books?.length}</p>
              <p>Total Books</p>
            </div>
            <div
              className="p-8 text-[18px] w-full border rounded-sm flex flex-col gap-2 justify-center items-center border-slate-700 cursor-pointer bg-slate-100 shadow-sm shadow-violet-200"
              onClick={() => Navigate("/issued-books")}
            >
              <p className="text-5xl">{issuedBooks?.length}</p>
              <p>Issued Books</p>
            </div>
            <div
              className="p-8 text-[18px] w-full border rounded-sm flex flex-col gap-2 justify-center items-center border-slate-700 cursor-pointer bg-slate-100 shadow-sm shadow-violet-200"
              onClick={() => Navigate("/deleted-books")}
            >
              <p className="text-5xl">{deletedBooks?.length}</p>
              <p>DeletedBooks</p>
            </div>
          </div>

          <div className="flex justify-between p-4 gap-4">
            <div className="flex flex-col h-160 w-[60%] border-1 rounded-sm border-slate-700 cursor-pointer bg-slate-50 shadow-md shadow-violet-200">
              <p className="text-2xl bg-violet-200 text-slate-900 rounded-t-sm py-3 pl-5 border border-transparent border-b-black">
                Users List
              </p>
              <div className="flex text-slate-900 justify-between px-4 py-1 font-merriweather text-[18px] bg-violet-100">
                <p className="w-60 flex justify-center">userId</p>
                <p className="w-60 flex justify-center">username</p>
              </div>
              <div className="h-full overflow-y-scroll">
                {users?.map((user) => (
                  <div className="flex justify-between px-4 p-2" key={user._id}>
                    <p className="w-60 flex justify-center">{user._id}</p>

                    <p className="text-gray-600 w-60 flex justify-center">
                      -{user.username}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex w-full flex-col h-160 border-1 rounded-sm bg-slate-50 shadow-md shadow-violet-200">
              <p className="text-2xl bg-violet-200 text-slate-900 rounded-t-sm py-3 pl-5 border border-transparent border-b-black">
                Books List
              </p>
              <div className="flex text-slate-900 justify-between px-4 py-1 font-merriweather text-[18px] bg-violet-100">
                <p className="w-80 flex justify-center align-center">bookId</p>
                <p className="w-80 flex justify-center align-center">
                  book name
                </p>
                <p className="w-80 flex justify-center align-center">author</p>
              </div>
              <div className="overflow-y-scroll h-full cursor-pointer">
                {books?.map((book) => (
                  <Link to={`/books/${book._id}`} key={book._id}>
                    <div
                      className="flex justify-between align-center px-4 p-2 "
                      key={book._id}
                    >
                      <p className="w-80  flex justify-center align-center">
                        {book._id}
                      </p>

                      <p className="w-80 flex justify-center align-center">
                        {book.bookName}
                      </p>

                      <p className="w-80  text-gray-600 flex justify-center align-center">
                        -{book.author}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
