import { useState } from "react";

function RiskMeter() {
  const investments = [
    {
      name: "Savings Account",
      risk: 1,
      returnLevel: 1,
      color: "bg-green-500",
      description:
        "Very safe but provides low returns. Suitable for emergency funds.",
    },
    {
      name: "Fixed Deposit",
      risk: 2,
      returnLevel: 2,
      color: "bg-blue-500",
      description:
        "Safe investment with fixed returns over a specified period.",
    },
    {
      name: "Gold",
      risk: 3,
      returnLevel: 3,
      color: "bg-yellow-500",
      description:
        "Protects against inflation but returns may vary over time.",
    },
    {
      name: "Mutual Funds",
      risk: 3,
      returnLevel: 4,
      color: "bg-purple-500",
      description:
        "Professionally managed investments offering balanced growth.",
    },
    {
      name: "Stocks",
      risk: 5,
      returnLevel: 5,
      color: "bg-red-500",
      description:
        "High risk with the potential for high long-term returns.",
    },
    {
      name: "Cryptocurrency",
      risk: 5,
      returnLevel: 5,
      color: "bg-orange-500",
      description:
        "Extremely volatile investment with significant profit and loss potential.",
    },
  ];

  const [selected, setSelected] = useState(investments[0]);

  const renderBars = (value, color) => {
    return (
      <div className="flex gap-2 mt-2">
        {[1, 2, 3, 4, 5].map((bar) => (
          <div
            key={bar}
            className={`h-3 w-10 rounded ${
              bar <= value ? color : "bg-slate-700"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="bg-slate-950 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">
          Risk vs
          <span className="text-green-400"> Return</span>
        </h2>

        <p className="text-center text-gray-400 mt-5 max-w-3xl mx-auto text-lg">
          Click on an investment option to compare its risk and expected return.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          <div className="space-y-4">

            {investments.map((item) => (
              <button
                key={item.name}
                onClick={() => setSelected(item)}
                className={`w-full text-left p-5 rounded-2xl transition border ${
                  selected.name === item.name
                    ? "bg-green-500 text-black border-green-500"
                    : "bg-slate-900 text-white border-slate-700 hover:border-green-500"
                }`}
              >
                {item.name}
              </button>
            ))}

          </div>

          <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 border border-slate-700">

            <h3 className="text-3xl font-bold text-green-400">
              {selected.name}
            </h3>

            <p className="text-gray-300 mt-5 leading-8">
              {selected.description}
            </p>

            <div className="mt-10">

              <h4 className="text-white text-xl font-semibold">
                Risk Level
              </h4>

              {renderBars(selected.risk, "bg-red-500")}

            </div>

            <div className="mt-10">

              <h4 className="text-white text-xl font-semibold">
                Expected Return
              </h4>

              {renderBars(selected.returnLevel, "bg-green-500")}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default RiskMeter;