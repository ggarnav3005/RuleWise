import { useState, useEffect } from "react";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import quizData from "../data/quizData";
import shuffleQuestions from "../utils/shuffleQuestions";

import QuizTimer from "../components/Quiz/QuizTimer";
import QuizCard from "../components/Quiz/QuizCard";
import ResultScreen from "../components/Quiz/ResultScreen";
import { motion } from "framer-motion";

function Quiz() {
  const [difficulty, setDifficulty] = useState("");
  const [questions, setQuestions] = useState([]);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [score, setScore] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (started && !finished) {
      setTimeLeft(30);
    }
  }, [currentQuestion, started, finished]);

  const startQuiz = (level) => {
    setDifficulty(level);

    setQuestions(
      shuffleQuestions(
        quizData[level],
        Math.min(10, quizData[level].length)
      )
    );

    setStarted(true);
    setFinished(false);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setTimeLeft(30);
  };

  const nextQuestion = () => {
    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }

    setSelectedAnswer("");

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  useEffect(() => {
    if (!selectedAnswer) return;

    const timer = setTimeout(() => {
      nextQuestion();
    }, 1500);

    return () => clearTimeout(timer);
  }, [selectedAnswer]);

  const handleTimeUp = () => {
    setSelectedAnswer("");

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setDifficulty("");
    setQuestions([]);
    setStarted(false);
    setFinished(false);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer("");
    setTimeLeft(30);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />

        <section className="max-w-5xl mx-auto py-20 px-6 text-center">

          <h1 className="text-5xl font-bold">
            Financial Literacy Quiz
          </h1>

          <p className="text-gray-400 mt-5 text-lg">
            Choose a difficulty level and test your financial knowledge.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            <button
              onClick={() => startQuiz("easy")}
              className="glass-card p-10 hover:scale-105 transition"
            >
              <h2 className="text-3xl font-bold text-green-400">
                Easy
              </h2>

              <p className="mt-3 text-gray-400">
                Beginner Friendly
              </p>

            </button>

            <button
              onClick={() => startQuiz("medium")}
              className="glass-card p-10 hover:scale-105 transition"
            >
              <h2 className="text-3xl font-bold text-yellow-400">
                Medium
              </h2>

              <p className="mt-3 text-gray-400">
                Intermediate Level
              </p>

            </button>

            <button
              onClick={() => startQuiz("hard")}
              className="glass-card p-10 hover:scale-105 transition"
            >
              <h2 className="text-3xl font-bold text-red-400">
                Hard
              </h2>

              <p className="mt-3 text-gray-400">
                Advanced Investors
              </p>

            </button>

          </div>

        </section>

        <Footer />

      </div>
    );
  }

  if (finished) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">

        <Navbar />

        <ResultScreen
          score={score}
          totalQuestions={questions.length}
          onRestart={restartQuiz}
        />

        <Footer />

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <section className="max-w-4xl mx-auto py-16 px-6">

        <p className="text-green-400 font-semibold">
          Question {currentQuestion + 1} of {questions.length}
        </p>

        <div className="w-full h-3 bg-slate-800 rounded-full mt-4 mb-10">

          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-500"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />

        </div>

        <QuizTimer
          timeLeft={timeLeft}
          setTimeLeft={setTimeLeft}
          onTimeUp={handleTimeUp}
        />

        <QuizCard
          question={questions[currentQuestion]}
          selectedAnswer={selectedAnswer}
          setSelectedAnswer={setSelectedAnswer}
        />

      </section>

      <Footer />

    </div>
  );
}

export default Quiz;