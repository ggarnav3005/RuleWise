import { useEffect } from "react";

function QuizTimer({
  timeLeft,
  setTimeLeft,
  onTimeUp,
}) {
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, setTimeLeft, onTimeUp]);

  const percentage = (timeLeft / 30) * 100;

  let color = "bg-green-500";

  if (timeLeft <= 20) {
    color = "bg-yellow-500";
  }

  if (timeLeft <= 10) {
    color = "bg-red-500";
  }

  return (
    <div className="mb-8">

      <div className="flex justify-between mb-2">

        <h3 className="font-semibold text-white">
          Time Remaining
        </h3>

        <span className="font-bold text-lg">
          {timeLeft}s
        </span>

      </div>

      <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">

        <div
          className={`${color} h-3 transition-all duration-1000`}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}

export default QuizTimer;