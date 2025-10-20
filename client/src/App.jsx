import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Home from "./components/Home";
import Book from "./components/Book";
import IssuedBooks from "./components/IssuedBooks";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/sign-up" element={<SignUp />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/issued-books" element={<IssuedBooks />}></Route>
          <Route path="/books/:id" element={<Book />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
