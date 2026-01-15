import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (login(email, password)) {
      toast.success("Login successful!");
      navigate("/");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center multicolor-bg">
      <div className="bg-white p-10 rounded-xl shadow-lg w-96 hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-5xl font-bold mb-20 text-center hover:text-blue-600 transition-colors duration-200">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border border-gray-300 p-2 mb-4 rounded hover:shadow-md focus:ring-2 focus:ring-blue-500 transition-all duration-200"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border border-gray-300 p-2 mb-4 rounded hover:shadow-md focus:ring-2 focus:ring-blue-500 transition-all duration-200"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full gradient-button text-white py-2 rounded hover:shadow-lg active:scale-95 transition-all duration-200"
        >
          Login
        </button>

        <p className="mt-4 text-center text-sm hover:text-gray-700 transition-colors duration-200">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:text-blue-800 hover:scale-105 transition-all duration-200">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
};

export default Login;
