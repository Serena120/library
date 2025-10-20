import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";
import Header from "./Header";
import { IoCreate } from "react-icons/io5";

const AddLibrarian = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const Navigate = useNavigate();

  const handleCreateLibrarian = async (e) => {
    e.preventDefault();

    try {
      const librarianData = {
        username: username,
        password: password,
        role: "librarian",
      };

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("librarian jwtoken"),
        },
      };

      const res = await axios.post(
        "http://localhost:5000/register",
        JSON.stringify(librarianData),
        config
      );

      if (res.status === 200) {
        console.log("Librarian added successfully!");
        alert("Librarian added successfully!");
        setUsername("");
        setPassword("");
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <>
      <Header />
      <div className="h-[90vh] flex justify-center items-center w-screen">
        <div className="p-10  flex flex-col justify-center items-center">
          <h1 className="p-5 text-3xl font-semibold flex justify-center items-center gap-2">
            Add Librarian
            <IoCreate className="size-9" />
          </h1>
          <form
            method="post"
            className="border-1 rounded-sm w-3/2 p-10 flex flex-col"
          >
            <input
              type="text"
              name="bookName"
              className="border border-transparent border-b-black p-2 outline-0"
              placeholder="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
            />
            <input
              type="text"
              name="author"
              className="border border-transparent border-b-black p-2 outline-0 mb-4"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="bg-black text-white rounded-sm w-32 h-10 cursor-pointer"
              onClick={handleCreateLibrarian}
            >
              Create Librarian
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddLibrarian;
