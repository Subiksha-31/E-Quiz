import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      console.log(response.data);
      // Store logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert(response.data.message);

      navigate("/dashboard");

    } catch (error) {

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server not responding");
      }

    }

  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          E-Quiz
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Online Learning & Assessment Platform
        </p>

        <form onSubmit={handleLogin}>

          <div className="mt-6">

            <label className="font-semibold">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg p-3 mt-2 mb-4 outline-none"
            />

            <label className="font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-3 mt-2"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-3 rounded-lg mt-6 hover:bg-blue-700"
            >
              Login
            </button>

            <p className="text-center mt-5">

              Don't have an account?

              <Link
                to="/register"
                className="text-blue-600 ml-2 font-semibold"
              >
                Register
              </Link>

            </p>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Login;