import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black text-white px-10 py-4 flex justify-center items-center shadow-md">
      <div className="flex space-x-12 text-lg font-semibold">

        <Link 
          to="/courses" 
          className="hover:text-blue-400 transition duration-300"
        >
          Courses
        </Link>

        <Link 
          to="/mylearning" 
          className="hover:text-blue-400 transition duration-300"
        >
          My Learning
        </Link>

        <Link 
          to="/dashboard" 
          className="hover:text-blue-400 transition duration-300"
        >
          Dashboard
        </Link>

        <Link 
          to="/user" 
          className="hover:text-blue-400 transition duration-300"
        >
          User Details
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;