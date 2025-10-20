import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import AddBook from "./components/AddBook";
import EditBook from "./components/EditBook";
import Books from "./components/Books";
import BookDetails from "./components/BookDetails";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Home from "./components/Home";
import Update from "./components/Update";
import AddLibrarian from "./components/AddLibrarian";
import DeletedBooks from "./components/DeletedBooks";
import IssuedBooks from "./components/IssuedBooks";
import Users from "./components/Users";
import ReturnedBooks from "./components/ReturnedBooks";

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <Header /> */}
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/sign-up" element={<SignUp />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/books" element={<Books />}></Route>
          <Route path="/users" element={<Users />}></Route>
          <Route path="/books/:id" element={<BookDetails />}></Route>
          <Route path="/add-book" element={<AddBook />}></Route>
          <Route path="/edit/:id" element={<EditBook />}></Route>
          <Route path="/update" element={<Update />}></Route>
          <Route path="/deleted-books" element={<DeletedBooks />}></Route>
          <Route path="/issued-books" element={<IssuedBooks />}></Route>
          <Route path="/returned-books" element={<ReturnedBooks />}></Route>
          <Route path="/add-librarian" element={<AddLibrarian />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
