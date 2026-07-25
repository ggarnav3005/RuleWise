function PerformanceBadge({ percentage }) {
  let badge = "";
  let color = "";
  let message = "";

  if (percentage === 100) {
    badge = "💎 Platinum";
    color = "text-cyan-400";
    message = "Outstanding! You're a financial expert!";
  } else if (percentage >= 80) {
    badge = "🥇 Gold";
    color = "text-yellow-400";
    message = "Excellent work! You have strong financial knowledge.";
  } else if (percentage >= 60) {
    badge = "🥈 Silver";
    color = "text-gray-300";
    message = "Good job! Keep learning to improve further.";
  } else {
    badge = "🥉 Bronze";
    color = "text-orange-400";
    message = "Nice effort! Practice more and you'll improve.";
  }

  return (
    <div className="glass-card p-8 text-center">

      <h2 className="text-2xl font-bold text-white mb-4">
        Your Achievement
      </h2>

      <h1 className={`text-5xl font-extrabold ${color}`}>
        {badge}
      </h1>

      <p className="text-gray-400 mt-6 text-lg">
        {message}
      </p>

    </div>
  );
}

export default PerformanceBadge;