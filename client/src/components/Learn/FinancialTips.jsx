function FinancialTips() {

  const tips = [
    {
      emoji: "💰",
      title: "Pay Yourself First",
      description:
        "Save at least 20% of your income before spending on anything else.",
    },
    {
      emoji: "📈",
      title: "Start Investing Early",
      description:
        "The earlier you invest, the more you benefit from compound interest.",
    },
    {
      emoji: "🛡",
      title: "Build an Emergency Fund",
      description:
        "Keep 3–6 months of living expenses for unexpected situations.",
    },
    {
      emoji: "⚖",
      title: "Diversify Investments",
      description:
        "Spread your investments across different asset classes to reduce risk.",
    },
    {
      emoji: "💳",
      title: "Avoid Bad Debt",
      description:
        "High-interest debt like credit cards can slow down wealth creation.",
    },
    {
      emoji: "🎯",
      title: "Set Financial Goals",
      description:
        "Create short-term and long-term financial goals and review them regularly.",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">
          Smart
          <span className="text-green-400"> Financial Tips</span>
        </h2>

        <p className="text-center text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
          Simple habits followed consistently can make a huge difference in your financial future.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {tips.map((tip, index) => (

            <div
              key={index}
              className="bg-slate-900 rounded-3xl border border-slate-700 p-8 hover:border-green-500 hover:scale-105 transition-all duration-300"
            >

              <div className="text-6xl">

                {tip.emoji}

              </div>

              <h3 className="text-2xl font-bold text-green-400 mt-6">

                {tip.title}

              </h3>

              <p className="text-gray-300 mt-5 leading-8">

                {tip.description}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FinancialTips;