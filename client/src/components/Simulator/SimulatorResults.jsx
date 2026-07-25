import AnimatedNumber from "../Common/AnimatedNumber";

function SimulatorResults({ data }) {
  if (!data) {
    return (
      <div className="bg-slate-900 rounded-3xl border border-slate-700 p-10 flex items-center justify-center">
        <p className="text-gray-400 text-lg">
          Run a simulation to see your investment results.
        </p>
      </div>
    );
  }

  const cards = [
    {
      title: "Final Value",
      value: data.finalAmount,
      color: "text-green-400",
    },
    {
      title: "Total Invested",
      value: data.totalInvested,
      color: "text-blue-400",
    },
    {
      title: "Estimated Profit",
      value: data.profit,
      color: "text-yellow-400",
    },
  ];

  const profitPercentage = (
    (data.profit / data.totalInvested) *
    100
  ).toFixed(2);

  return (
    <div className="space-y-6">

      {/* Summary Cards */}

      <div className="grid gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg hover:shadow-green-500/20 hover:border-green-500 transition-all duration-300"
          >
            <h3 className="text-gray-400 text-sm uppercase tracking-wide">
              {card.title}
            </h3>

            <h2 className={`text-3xl font-bold mt-3 ${card.color}`}>
              <AnimatedNumber
                value={card.value}
                prefix="₹"
              />
            </h2>
          </div>
        ))}

      </div>

      {/* Profit Percentage */}

      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg hover:shadow-purple-500/20 hover:border-purple-500 transition-all duration-300">

        <h3 className="text-gray-400 text-sm uppercase tracking-wide">
          Profit Percentage
        </h3>

        <h2 className="text-3xl font-bold text-purple-400 mt-3">
          <AnimatedNumber
            value={profitPercentage}
            suffix="%"
          />
        </h2>

      </div>

      {/* Investment Breakdown */}

      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">

        <h3 className="text-xl font-semibold text-white mb-5">
          Investment Breakdown
        </h3>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span className="text-gray-400">
              Initial Investment
            </span>

            <span className="text-white font-semibold">
              ₹{data.principal.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Monthly SIP
            </span>

            <span className="text-white font-semibold">
              ₹{data.sip.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Annual Return
            </span>

            <span className="text-white font-semibold">
              {data.rate}%
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Investment Period
            </span>

            <span className="text-white font-semibold">
              {data.years} Years
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default SimulatorResults;