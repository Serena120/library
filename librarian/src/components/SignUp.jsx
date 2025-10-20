import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CiUser } from "react-icons/ci";
import { CiLock } from "react-icons/ci";
import shelf from "../assets/bookShelf-a.png";
import shelf2 from "../assets/bookShelf-b.png";
import background from "../assets/background-3.png";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const Navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("librarian jwtoken");
    if (loggedIn) {
      Navigate("/");
      return;
    }
  });

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    console.log("You've submitted the form", username, password);

    const userData = {
      username: username,
      password: password,
      role: "admin",
    };

    const res = await axios.post(
      "http://localhost:5000/register",
      JSON.stringify(userData),
      {
        headers: {
          "Content-type": "application/json",
          //   Authorization: Bearer localStorage.getItem("jwtoken"),
        },
      }
    );

    if (res.status === 200) {
      console.log("user registered successfully");
      Navigate("/login");
    } else {
      console.log("error creating user->frontend side");
    }
  };

  return (
    <>
      {/* bg-linear-to-r from-creamy-biscotti to- */}
      <div className="login-main h-screen w-screen flex justify-center items-center bg-no-repeat font-poppins bg-linear-to-r from-slate-50 to-violet-100">
        <div className="border-1-violet-300 rounded-md w-[85vw] h-[85vh] flex shadow-md shadow-violet-300">
          {/* div 1 */}
          <div className="bg-violet-200 w-full h-full border border-transparent rounded-l-md flex flex-col justify-between items-center">
            {/* <div className="flex flex-col justify-center items-center h-"> */}
            <div className="flex flex-col items-center">
              <h1 className="mt-28 text-3xl font-merriweather">
                Welcome to Libby!
              </h1>
              <p className="font-roboto">
                Sign up to access our extensive catalogue of books
              </p>
            </div>

            <img src={shelf} className="px-28 pb-8 border-black" />
            {/* </div> */}
          </div>
          {/* div 2 */}
          <div className="bg-white w-full text-olivewood flex flex-col justify-center items-center gap-8 border border-violet-300  rounded-r-md font-poppins">
            <h1 className="text-slate-700 font-semi-bold font-merriweather text-5xl py-4">
              Sign up
            </h1>
            <form method="post" className="flex flex-col gap-6">
              <div className="flex items-center gap-2 border-b-2 border-slate-600 pb-1 w-90 pl-1">
                <CiUser className="size-6" />
                <input
                  type="text"
                  placeholder="username"
                  name="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-olivewood text-[19px] outline-0"
                />
              </div>
              <div className="flex items-center gap-2 border-b-2 border-slate-600 pb-1 pl-1 w-90">
                <CiLock className="size-6" />
                <input
                  type="password"
                  placeholder="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-olivewood text-[19px] outline-0"
                />
              </div>
              <div>
                <button
                  className="w-30 h-10 mb-2 bg-slate-700 border-transparent rounded-sm text-violet-50 flex items-center justify-center cursor-pointer"
                  type="submit"
                  value="submit"
                  onClick={handleCreateSubmit}
                >
                  Sign Up
                </button>
                <p
                  className="text-[15px] text-slate-900 cursor-pointer hover:text-violet-400"
                  onClick={() => Navigate("/login")}
                >
                  Already have an account? Login
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
