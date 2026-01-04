import React, { useState } from "react";

const CardForm = () => {
  const [userName, setUserName] = useState("");
  const [userUrl, setUserUrl] = useState("");
  const [userRole, setUserRole] = useState("");
  const [userDesc, setUserDesc] = useState("");
  const userData = JSON.parse(localStorage.getItem("allUser")) || [];
  const [allUser, setAllUser] = useState(userData);

  const submitHandler = (e) => {
    e.preventDefault();
    const oldUser = [...allUser, { userName, userUrl, userRole, userDesc }];
    localStorage.setItem("allUser", JSON.stringify(oldUser));
    setAllUser(oldUser);
    setUserName("");
    setUserUrl("");
    setUserRole("");
    setUserDesc("");
  };

  const deleteHandler = (idx) =>{
    const copyUser = [...userData];
    copyUser.splice(idx,1);
    localStorage.setItem("allUser",JSON.stringify(copyUser));
    setAllUser(copyUser);
  }

  return (
    <div>
      <form onSubmit={(e) => submitHandler(e)} className="flex flex-col gap-5">
        <input
          className="px-5 py-2 border rounded lg:w-4xl md:w-2xl sm:w-xl m-auto"
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
        <input
          className="px-5 py-2 border rounded lg:w-4xl md:w-2xl sm:w-xl m-auto"
          type="text"
          placeholder="image URL"
          value={userUrl}
          onChange={(e) => {
            setUserUrl(e.target.value);
          }}
        />
        <input
          className="px-5 py-2 border rounded lg:w-4xl md:w-2xl sm:w-xl m-auto"
          type="text"
          placeholder="Enter your role"
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value);
          }}
        />
        <input
          className="px-5 py-2 border rounded lg:w-4xl md:w-2xl sm:w-xl m-auto"
          type="text"
          placeholder="Enter Description"
          value={userDesc}
          onChange={(e) => {
            setUserDesc(e.target.value);
          }}
        />
        <button className="active:scale-95 px-5 py-2 rounded lg:w-4xl md:w-2xl sm:w-xl bg-emerald-700 font-bold m-auto">
          Create User
        </button>
      </form>
      <div className="md:flex md:flex-wrap md:gap-4">
        {allUser.map((elem, idx) => (
          <div key={idx} className="bg-white lg:w-88 md:w-80 md:flex sm:w-40 p-3 m-5 rounded-xl flex flex-col items-center gap-2">
            <img
              className="h-20 w-20 rounded-full object-cover"
              src={elem.userUrl}
              alt="img"
            />
            <h2 className="text-2xl font-bold text-black">{elem.userName}</h2>
            <h3 className="text-blue-500">{elem.userRole}</h3>
            <h4 className="text-black">{elem.userDesc}</h4>
            <button
              onClick={() => {
                deleteHandler(idx);
              }}
              className=" active:scale-95 bg-red-500 px-5 py-2 rounded font-bold"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardForm;
