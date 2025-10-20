import React, { useState } from "react";
import Header from "./Header";
import axios from "axios";
import { IoCreate } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");
  const [quantity, setQuantity] = useState(0);
  const Navigate = useNavigate();

  const handleNewBookSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.set("image", image);
    formData.set("bookName", bookName);
    formData.set("author", author);
    formData.set("quantity", quantity);

    const bookImage = formData.get("image");

    console.log(bookImage);
    try {
      // const bookData = {
      //   bookName: formData.get("bookName"),
      //   author: formData.get("author"),
      //   image: formData.get("image"),
      //   quantity: formData.get("quantity"),
      // };

      // console.log(bookData);
      const config = {
        headers: {
          // "Content-Type": "application/json",
          Authorization: localStorage.getItem("admin jwtoken"),
        },
      };

      const res = await axios.post(
        "http://localhost:5000/books/add",
        formData,
        config
      );

      if (res.status === 200) {
        console.log("book added successfully!");
        alert("book added successfully!");
        setBookName("");
        setAuthor("");
        setQuantity("");
        Navigate("/books");
      }
    } catch (error) {
      alert(error);
      console.log(error);
    }
  };

  return (
    <>
      <Header />
      <div className="h-[90vh] flex justify-center items-center w-screen">
        <div className="p-10  flex flex-col justify-center items-center">
          <h1 className="p-5 text-3xl font-semibold flex justify-center items-center gap-2">
            Add new book
            <IoCreate className="size-9" />
          </h1>
          <form
            onSubmit={handleNewBookSubmit}
            method="post"
            encType="multipart/form-data"
            // className="border-1 rounded-sm w-3/2 p-10 flex flex-col justify-center"
            className="w-full max-w-lg mx-auto p-6 border rounded-sm shadow-sm flex flex-col gap-6"
            action="/books/add"
          >
            <input
              type="text"
              name="bookName"
              className="border-b border-black px-2 py-1 outline-none"
              placeholder="book name"
              value={bookName}
              onChange={(e) => setBookName(e.target.value)}
            />

            <input
              type="text"
              name="author"
              className="border-b border-b-black px-2 py-1 outline-0 "
              placeholder="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />

            {/* <input
              type="file"
              accept="image/*"
              name="image"
              className="border border-transparent border-b-black p-2 outline-0"
              onChange={(e) => setImage(e.target.files[0])}
            /> */}
            <div className="flex gap-2 w-full items-center">
              <p className="text-sm font-medium text-gray-900 w-45">
                Upload Book Cover
              </p>
              <input
                type="file"
                accept="image/*"
                name="image"
                onChange={(e) => setImage(e.target.files[0])}
                className=" w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-2
               file:rounded-sm file:border-0
               file:text-sm file:font-semibold
               file:bg-blue-50 file:text-blue-700
               hover:file:bg-blue-100
               file: cursor-pointer
               "
              />
            </div>

            <input
              type="number"
              name="quantity"
              className="border border-transparent border-b-black p-2 mb-4 outline-0"
              placeholder="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
            <button
              type="submit"
              className="bg-black text-white rounded-sm w-28 h-10 cursor-pointer"
              onClick={handleNewBookSubmit}
            >
              Add Book
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddBook;
