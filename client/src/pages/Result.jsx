import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import axios from "axios";

function Result() {

  const location = useLocation();
  const navigate = useNavigate();
  const saved = useRef(false);
  const { score, total, subject } = location.state || {
    score: 0,
    total: 0,
    subject: "",
  };

  const percentage = total ? ((score / total) * 100).toFixed(0) : 0;

  let message = "";

  if (percentage >= 80) {
    message = "Excellent!";
  } else if (percentage >= 60) {
    message = "Good Job!";
  } else if (percentage >= 40) {
    message = "Keep Practicing!";
  } else {
    message = "Needs Improvement!";
  }

  useEffect(() => {

  if (saved.current) return;

  saved.current = true;

  const saveResult = async () => {

    try {

      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) return;

      await axios.post(
        "http://localhost:5000/api/results/save",
        {
          userId: user.id,
          subject,
          score,
          totalQuestions: total,
        }
      );

    } catch (error) {

      console.error(error);

    }

  };

  if (subject) {
    saveResult();
  }

}, [subject, score, total]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white shadow-xl rounded-xl p-10 w-[450px] text-center">

        <h1 className="text-4xl font-bold text-green-600">
          Quiz Completed 🎉
        </h1>

        <p className="mt-3 text-gray-600 text-lg">
          Subject: <span className="font-bold uppercase">{subject}</span>
        </p>

        <div className="mt-8">

          <h2 className="text-2xl font-bold">
            Score
          </h2>

          <p className="text-5xl font-bold text-blue-600 mt-2">
            {score} / {total}
          </p>

        </div>

        <div className="mt-8">

          <h2 className="text-xl font-semibold">
            Percentage
          </h2>

          <p className="text-3xl font-bold text-purple-600 mt-2">
            {percentage}%
          </p>

        </div>

        <h2 className="mt-8 text-2xl font-bold text-green-600">
          {message}
        </h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default Result;