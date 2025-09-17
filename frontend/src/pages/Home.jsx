import React from "react";
import {Link} from "react-router-dom"
const Home = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-r from-blue-100 via-white to-blue-100">
      <div className="card flex flex-col items-center rounded-2xl p-8 shadow-2xl bg-white max-w-md w-full space-y-6">
        {/* Heading */}
        <div className="heading text-3xl font-bold text-center">
          <p>
            <span className="text-blue-600">Do</span>
            <span className="text-gray-800"> Something </span>
            <span className="text-blue-600">TO</span>
            <span className="text-gray-800">day</span>
          </p>
        </div>

        {/* Content */}
        <div className="content text-gray-600 text-center leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut possimus
          illum sapiente, officia libero, culpa, veniam reprehenderit optio
          sequi sunt doloremque provident id commodi alias sit voluptas earum
          sed adipisci!
        </div>

        {/* Buttons */}
        <div className="button flex gap-4">
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition duration-300">
            <Link to="/login">
            Login
            </Link>
          </button>
          <button className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg shadow-md hover:bg-gray-300 transition duration-300">
            <Link to="/register">
            Register
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
