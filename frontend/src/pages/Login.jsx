import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../api/auth";

const Login = () => {
  const navigate = useNavigate()
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // reusable input handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // login button click
  const handleLogin = async(e) => {
    e.preventDefault();
    try {
      const res = await loginUser(loginData)
      localStorage.setItem("token",res.data.token) 
      toast.success(res.data.message || "Login ho gaya ✅");
          setLoginData({ email: "", password: "" });
          navigate("/landing");


    } catch (error) {
      toast.error(error.response.data.message || "login failed")
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gradient-to-r from-blue-100 via-white to-blue-100">
      <div className="card flex flex-col max-w-md w-full bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit" 
            className="w-full cursor-pointer bg-blue-500 text-white py-2 rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center text-gray-600 mt-4">
          Don’t have an account?{" "}
          <span className="text-blue-500 hover:underline cursor-pointer">
            <Link to="/register">Register here</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
