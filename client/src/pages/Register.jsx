import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {

    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert(response.data.message);

      setName("");
      setEmail("");
      setPassword("");

      navigate("/");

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

      <div className="bg-white shadow-lg rounded-xl p-8 w-[400px]">

        <h1 className="text-3xl font-bold text-center text-green-600">
          Register
        </h1>

        <form onSubmit={handleRegister}>

          <div className="mt-6">

            <label>Name</label>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-3 rounded-lg mt-2 mb-4"
            />

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded-lg mt-2 mb-4"
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded-lg mt-2"
            />

            <button
              type="submit"
              className="w-full bg-green-600 text-white p-3 rounded-lg mt-6 hover:bg-green-700"
            >
              Register
            </button>

            <p className="text-center mt-5">

              Already have an account?

              <Link
                to="/"
                className="text-blue-600 ml-2 font-semibold"
              >
                Login
              </Link>

            </p>

          </div>

        </form>

      </div>

    </div>

  );
}

export default Register;