import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import questions from "../data/questions";

function Quiz() {
  const { subject } = useParams();
  const navigate = useNavigate();

  const quizData = questions[subject];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  if (!quizData) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold text-red-600">
          Subject Not Found
        </h1>
      </div>
    );
  }

  const question = quizData[currentQuestion];

  const selectOption = (option) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: option,
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitQuiz = () => {
    let score = 0;

    quizData.forEach((q, index) => {
      if (selectedAnswers[index] === q.answer) {
        score++;
      }
    });

    navigate("/result", {
      state: {
        score,
        total: quizData.length,
        subject,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-blue-600 text-white p-5">
        <h1 className="text-3xl font-bold">
          {subject.toUpperCase()} Quiz
        </h1>
      </div>

      <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-xl shadow">

        <h2 className="text-lg font-semibold text-gray-500">
          Question {currentQuestion + 1} / {quizData.length}
        </h2>

        <h1 className="text-2xl font-bold mt-4">
          {question.question}
        </h1>

        <div className="mt-8 space-y-4">

          {question.options.map((option) => (

            <button
              key={option}
              onClick={() => selectOption(option)}
              className={`w-full p-4 rounded-lg border text-left ${
                selectedAnswers[currentQuestion] === option
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              {option}
            </button>

          ))}

        </div>

        <div className="flex justify-between mt-10">

          <button
            onClick={previousQuestion}
            disabled={currentQuestion === 0}
            className="bg-gray-600 text-white px-6 py-3 rounded-lg disabled:bg-gray-300"
          >
            Previous
          </button>

          {currentQuestion === quizData.length - 1 ? (

            <button
              onClick={submitQuiz}
              className="bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              Submit
            </button>

          ) : (

            <button
              onClick={nextQuestion}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Next
            </button>

          )}

        </div>

      </div>

    </div>
  );
}

export default Quiz;