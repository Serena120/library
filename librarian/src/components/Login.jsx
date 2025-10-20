import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CiUser } from "react-icons/ci";
import { CiLock } from "react-icons/ci";
import bookStack from "../assets/booksStack.png";

const Login = () => {
  //   const cookies = new Cookies();
  const Navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const loggedIn = localStorage.getItem("librarian jwtoken");

    if (loggedIn) {
      Navigate("/");
      return;
    }
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = {
        username: username,
        password: password,
        role: "librarian",
      };
      const config = { headers: { "Content-type": "application/json" } };

      const res = await axios.post(
        "http://localhost:5000/login",
        JSON.stringify(userData),
        config
      );

      if (res.status === 200) {
        console.log("logged in successfully", {
          accessToken: res.data.accessToken,
          refreshToken: res.data.refreshToken,
        });
        const token = res.data.accessToken;
        //   cookies.set("jwt", token);
        localStorage.setItem("librarian jwtoken", "Bearer " + token);
        Navigate("/");
      }
    } catch (error) {
      console.log(error);
      alert("Invalid credentials");
    }
  };

  return (
    <>
      <div
        className="login-main h-screen w-screen flex justify-center items-center bg-no-repeat font-poppins bg-linear-to-r from-violet-100 to-slate-50"
        // style={{ backgroundImage: `url(${background})` }}
      >
        <div className="border-1-violet-300 rounded-md w-[85vw] h-[85vh] flex shadow-md shadow-violet-300">
          <div className="bg-white w-full text-olivewood flex flex-col justify-center items-center gap-8 border border-violet-300  rounded-l-md font-poppins">
            <p className="text-slate-700 font-semi-bold font-merriweather text-5xl py-4">
              Login
            </p>
            <form method="post" className="flex flex-col gap-6">
              <div className="flex items-center gap-2 border-b-2  border-slate-600 pb-1 w-90 pl-1">
                <CiUser className="size-6" />
                <input
                  type="text"
                  placeholder="username"
                  name="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-olivewood text-[19px] outline-0 "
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
                  onClick={handleLoginSubmit}
                >
                  Login
                </button>
                {/* <p
                  className="text-[15px] text-slate-900 cursor-pointer hover:text-violet-400"
                  onClick={() => Navigate("/sign-up")}
                >
                  Already have an account? Login
                </p> */}
              </div>
            </form>
          </div>

          {/* div 1 */}
          <div className="bg-violet-200 w-full h-full border border-transparent rounded-r-md flex flex-col justify-center items-center">
            {/* <div className="flex flex-col justify-center items-center h-"> */}
            <div className="flex flex-col items-center mt-28">
              <p className="font-merriweather text-3xl">Welcome Back!</p>
              <p className="font-roboto">get back to where you left off</p>
            </div>

            <img src={bookStack} className="px-40 border-black" />
            {/* </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
