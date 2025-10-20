import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoIosLogOut } from "react-icons/io";
import IssuedBooks from "./IssuedBooks";

const Header = () => {
  const [selectedItem, setSelectedItem] = useState("");
  const Navigate = useNavigate();
  const handleItemClick = (item) => {
    setSelectedItem(item);
  };

  const handleLogout = () => {
    localStorage.removeItem("jwtoken");
    Navigate("/login");
    console.log("logged out");
  };

  return (
    <div className="w-screen h-18 bg-black flex justify-center items-center font-roboto">
      <div className="flex text-white gap-4 w-full pl-5 justify-start items-center text-[20px]">
        <Link to={"/"}>
          <p
            className={` ${
              selectedItem === "Home" || window.location.pathname === "/"
                ? "text-violet-300" // Active state for selected item
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Home")}
          >
            Home
          </p>
        </Link>

        <Link to={"/issued-books"}>
          <p
            className={` ${
              selectedItem === "Issued Books" ||
              window.location.pathname === "/issued-books"
                ? "text-violet-300"
                : "text-white  hover:text-violet-300"
            }`}
            onClick={() => handleItemClick("Issued Books")}
          >
            Issued Books
          </p>
        </Link>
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
