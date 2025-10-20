import React, { useEffect, useState } from "react";
import { getAllUsers } from "../Api";
import { useNavigate } from "react-router-dom";
import Header from "./Header";

const Users = () => {
  const [users, setUsers] = useState([]);

  const [searchUsername, setSearchUsername] = useState("");
  const Navigate = useNavigate();

  useEffect(() => {
    const getUsers = async () => {
      const filters = { username: searchUsername };
      const users = await getAllUsers(filters);
      setUsers(users);
    };
    getUsers();
  }, [searchUsername]);

  return (
    <>
      <Header />
      <div className=" h-[90vh] w-screen">
        <div className="flex flex-col h-full grid-cols-3 text-slate-800 gap-2 ">
          <div className="flex gap-4 text-2xl bg-violet-200 text-slate-900 rounded-t-sm py-4 pl-5 border-b ">
            <p className="">Users List</p>

            <input
              type="text"
              placeholder="search by username"
              value={searchUsername}
              onChange={(e) => setSearchUsername(e.target.value)}
              className="border border-violet-900 p-2 rounded-sm h-9 bg-violet-100 text-[15px]"
            />
            <div
              onClick={() => {
                setSearchUsername("");
              }}
              className="cursor-pointer border flex justify-center items-center border-violet-900 p-2 rounded-sm h-9 text-[15px] hover:bg-violet-100"
            >
              clear filter
            </div>
          </div>
          <div className="flex flex-col gap-2 px-2 overflow-y-auto">
            {users.map((user) => (
              <div
                key={user._id}
                className="flex gap-4 justify-start w-full border border-slate-700 p-4 rounded-sm cursor-pointer bg-slate-50 shadow-sm shadow-violet-200"
              >
                <div className="flex flex-col gap-1 mt-[2px]">
                  <p className=" font-poppins text-[15px]">
                    <span className="font-semibold text-black">userId : </span>
                    {user._id}
                  </p>
                  <p className=" font-merriweather text-[16px]">
                    <span className="font-semibold text-black font-poppins">
                      username :{" "}
                    </span>
                    {user.username}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Users;
