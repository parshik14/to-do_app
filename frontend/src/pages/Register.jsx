import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import { toast } from "react-toastify";
const Register = () => {
  const navigate = useNavigate()
  const [userData, setUserData] = useState({
    userName: "",
    email: "",
    password: "",
  });

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await registerUser(userData);
    toast.success(res.data.message || "Register ho gaya ✅");
    console.log("Response:", res.data);

    // reset all fields
    setUserData({ userName: "", email: "", password: "" });

    // navigate after success
    navigate("/login");
  } catch (error) {
    toast.error(error.response?.data?.message || "Registration failed ❌");
    console.error(
      "Registration Failed:",
      error.response?.data || error.message
    );
  }
};

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-r from-gray-600 via-white to-gray-600">
      <div className="card flex flex-col max-w-md w-full bg-yellow-100 p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              User Name
            </label>
            <input
              type="text"
              name="userName"
              placeholder="Enter your name"
              required
              value={userData.userName}
              onChange={(e) =>
                setUserData({ ...userData, [e.target.name]: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={userData.email}
              onChange={(e) =>
                setUserData({ ...userData, [e.target.name]: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={userData.password}
              onChange={(e) =>
                setUserData({ ...userData, [e.target.name]: e.target.value })
              }
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg shadow-md hover:bg-blue-600 transition duration-300 cursor-pointer"
          >
            Register Yourself
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Already Registered?{" "}
          <span className="text-blue-500 hover:underline">
            <Link to="/login">Login Here</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
