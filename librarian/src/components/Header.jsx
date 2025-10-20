import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoIosLogOut } from "react-icons/io";

const Header = () => {
  const [selectedItem, setSelectedItem] = useState("");
  const Navigate = useNavigate();
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const handleLogout = () => {
    localStorage.removeItem("librarian jwtoken");
    Navigate("/login");
    console.log("logged out");
  };

  return (
    <div className="w-screen h-20 bg-black flex justify-center items-center font-roboto">
      <div className="flex text-white gap-6 w-full pl-5 justify-start items-center text-[20px]">
        <Link to={"/"}>
          <p
            className={` ${
              selectedItem === "home" || window.location.pathname === "/"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("home")}
          >
            Home
          </p>
        </Link>

        <Link to={"/books"}>
          <p
            className={` ${
              selectedItem === "Books" || window.location.pathname === "/books"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Books")}
          >
            Books
          </p>
        </Link>

        <Link to={"/users"}>
          <p
            className={` ${
              selectedItem === "Users" || window.location.pathname === "/users"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Users")}
          >
            Users
          </p>
        </Link>

        <Link to={"/deleted-books"}>
          <p
            className={` ${
              selectedItem === "Deleted Books" ||
              window.location.pathname === "/deleted-books"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Deleted Books")}
          >
            Deleted Books
          </p>
        </Link>

        <Link to={"/issued-books"}>
          <p
            className={` ${
              selectedItem === "Issued Books" ||
              window.location.pathname === "/issued-books"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Issued Books")}
          >
            Issued Books
          </p>
        </Link>

        <Link to={"/returned-books"}>
          <p
            className={` ${
              selectedItem === "Returned Books" ||
              window.location.pathname === "/returned-books"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Returned Books")}
          >
            Returned Books
          </p>
        </Link>

        <Link to={"/add-book"}>
          <p
            className={` ${
              selectedItem === "Add book" ||
              window.location.pathname === "/add-book"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Add book")}
          >
            Add book
          </p>
        </Link>

        <Link to={"/update"}>
          <p
            className={` ${
              selectedItem === "Update" ||
              window.location.pathname === "/update"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("update")}
          >
            Update
          </p>
        </Link>

        {/* <Link to={"/add-librarian"}>
          <p
            className={` ${
              selectedItem === "Add Librarian" ||
              window.location.pathname === "/add-librarian"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Add Librarian")}
          >
            Add Librarian
          </p>
        </Link> */}
      </div>

      <div className="pr-6">
        <button
          className="text-slate-700 font-roboto bg-violet-200 cursor-pointer border-transparent rounded-sm h-10 w-30 flex justify-center items-center gap-2 text-[19px]"
          onClick={handleLogout}
        >
          Log out
          <IoIosLogOut className="size-5" />
        </button>
      </div>
    </div>
  );
};

export default Header;
