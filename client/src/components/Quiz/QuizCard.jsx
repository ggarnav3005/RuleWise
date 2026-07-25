function QuizCard({
  question,
  selectedAnswer,
  setSelectedAnswer,
}) {
  const correctAnswer = question.answer;

  return (
    <div className="glass-card p-8">

      <h2 className="text-3xl font-bold text-white mb-8 leading-relaxed">
        {question.question}
      </h2>

      <div className="space-y-5">

        {question.options.map((option) => {

          const isSelected = selectedAnswer === option;
          const isCorrect = option === correctAnswer;

          let style =
            "bg-slate-900 border-slate-700 text-white hover:border-green-400 hover:bg-slate-800";

          if (selectedAnswer) {

            if (isCorrect) {
              style =
                "bg-green-500 border-green-400 text-black scale-[1.02] shadow-lg shadow-green-500/30";
            }

            if (isSelected && !isCorrect) {
              style =
                "bg-red-500 border-red-400 text-white scale-[1.02] shadow-lg shadow-red-500/30";
            }

          }

          return (

            <button
              key={option}
              disabled={selectedAnswer !== ""}
              onClick={() => setSelectedAnswer(option)}
              className={`
                w-full
                text-left
                rounded-2xl
                p-5
                border
                transition-all
                duration-300
                ${style}
              `}
            >
              {option}
            </button>

          );

        })}

      </div>

    </div>
  );
}

export default QuizCard;