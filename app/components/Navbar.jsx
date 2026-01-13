"use client";

import React from "react";

const Navbar = ({ onCreate }) => {
  return (
    <div>
      <header className="flex justify-between items-center p-4 bg-amber-200">
        <h2 className="font-bold text-amber-700 font-extrabold text-4xl">
          Kanban Board
        </h2>
        <button
          onClick={() => onCreate && onCreate()}
          className="px-4 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-md"
        >
          Create Project
        </button>
        <button className="px-4 py-2 text-sm bg-fuchsia-500 text-white font-bold rounded-md">
          Logout
        </button>
      </header>
    </div>
  );
};

export default Navbar;
