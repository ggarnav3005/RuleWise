import Confetti from "react-confetti";
import PerformanceBadge from "./PerformanceBadge";

function ResultScreen({
  score,
  totalQuestions,
  onRestart,
}) {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="relative">

      <Confetti
        recycle={false}
        numberOfPieces={250}
      />

      <div className="max-w-3xl mx-auto py-12">

        <div className="glass-card p-10 text-center">

          <h1 className="text-5xl font-bold text-white">
            🎉 Quiz Completed!
          </h1>

          <p className="text-gray-400 mt-5 text-lg">
            Great effort! Here's how you performed.
          </p>

          <div className="mt-10">

            <h2 className="text-green-400 text-6xl font-extrabold">
              {score} / {totalQuestions}
            </h2>

            <p className="text-2xl text-white mt-4">
              {percentage}% Score
            </p>

          </div>

        </div>

        <div className="mt-8">
          <PerformanceBadge percentage={percentage} />
        </div>

        <div className="flex justify-center mt-10">

          <button
            onClick={onRestart}
            className="primary-btn"
          >
            🔄 Play Again
          </button>

        </div>

      </div>

    </div>
  );
}

export default ResultScreen;