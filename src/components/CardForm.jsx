import React, { useState } from "react";
import Card from "./Card";

const CardForm = () => {
  const [userName, setUserName] = useState("");
  const [userUrl, setUserUrl] = useState("");
  const [userRole, setUserRole] = useState("");
  const [userDesc, setUserDesc] = useState("");
  const userData = JSON.parse(localStorage.getItem("allUser"))||[];
  const [allUser, setAllUser] = useState(userData);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(userName, userUrl, userRole, userDesc);
    const oldUser = [...allUser, { userName, userUrl, userRole, userDesc }];
    localStorage.setItem("allUser",JSON.stringify(oldUser));
    setAllUser(oldUser);
    console.log(oldUser);
    setUserName('');
    setUserUrl('');
    setUserRole('');
    setUserDesc('');
  };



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
          <Card key={idx} elem={elem} idx={idx}/>
        ))}
      </div>
    </div>
  );
};

export default CardForm;
