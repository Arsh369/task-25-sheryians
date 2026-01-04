import React, { useState } from "react";

const Card = (props) => {
  const { userName, userUrl, userRole, userDesc } = props.elem;
  const idx = props.idx;
  const localUser = JSON.parse(localStorage.getItem("allUser")) || [];
  console.log(localUser);
  const removehandler = (idx) => {
    const copyUser = [...localUser];
    copyUser.splice(idx,1);
    localStorage.setItem("allUser",JSON.stringify(copyUser));
  };
  return (
    <div className="bg-white lg:w-88 md:w-80 md:flex sm:w-40 p-3 m-5 rounded-xl flex flex-col items-center gap-2">
      <img className="h-20 w-20 rounded-full" src={userUrl} alt="img" />
      <h2 className="text-2xl font-bold text-black">{userName}</h2>
      <h3 className="text-blue-500">{userRole}</h3>
      <h4 className="text-black">{userDesc}</h4>
      <button
        onClick={() => {
          removehandler(idx);
        }}
        className=" active:scale-95 bg-red-500 px-5 py-2 rounded font-bold"
      >
        Remove
      </button>
    </div>
  );
};

export default Card;
