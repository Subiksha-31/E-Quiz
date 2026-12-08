import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);

  const subjects = [
    "Java",
    "SQL",
    "HTML",
    "CSS",
    "JavaScript",
    "Aptitude"
  ];

  useEffect(() => {

    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (!loggedUser) {
      navigate("/");
      return;
    }

    setUser(loggedUser);

    fetchResults(loggedUser.id);

  }, []);

  const fetchResults = async (userId) => {

    try {

      const response = await axios.get(
        `http://localhost:5000/api/results/${userId}`
      );

      setResults(response.data.results);

    } catch (error) {

      console.log(error);

    }

  };

  const logout = () => {

    localStorage.removeItem("user");
    navigate("/");

  };

  return (

    <div className="min-h-screen bg-gray-100">

      <div className="bg-blue-600 text-white p-5 shadow flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            E-Quiz Dashboard
          </h1>

          <p className="mt-2">
            Welcome, {user?.name}
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-10">

        {subjects.map((subject) => (

          <div
            key={subject}
            onClick={() => navigate(`/quiz/${subject.toLowerCase()}`)}
            className="bg-white rounded-xl shadow-lg p-8 text-center cursor-pointer hover:bg-blue-50 hover:scale-105 transition"
          >

            <h2 className="text-2xl font-bold text-blue-600">
              {subject}
            </h2>

            <p className="mt-3 text-gray-500">
              10 Questions
            </p>

            <button
              className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Start Quiz
            </button>

          </div>

        ))}

      </div>

      <div className="mx-10 mb-10 bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-5">
          Previous Quiz Results
        </h2>

        <table className="w-full border">

          <thead>

            <tr className="bg-blue-600 text-white">

              <th className="p-3">Subject</th>
              <th className="p-3">Score</th>
              <th className="p-3">Percentage</th>
              <th className="p-3">Date</th>

            </tr>

          </thead>

          <tbody>

            {results.length === 0 ? (

              <tr>

                <td
                  colSpan="4"
                  className="text-center p-5"
                >
                  No Quiz Attempted Yet
                </td>

              </tr>

            ) : (

              results.map((result) => (

                <tr
                  key={result.id}
                  className="text-center border-b"
                >

                  <td className="p-3">
                    {result.subject}
                  </td>

                  <td className="p-3">
                    {result.score} / {result.total_questions}
                  </td>

                  <td className="p-3">
                    {result.percentage}%
                  </td>

                  <td className="p-3">
                    {new Date(result.created_at).toLocaleDateString()}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Dashboard;