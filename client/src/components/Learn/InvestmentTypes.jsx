function InvestmentTypes() {
  const investments = [
    {
      name: "🏦 Fixed Deposit",
      returns: "5% - 7%",
      risk: "Low",
      best: "Safe Investors",
      advantages: [
        "Guaranteed Returns",
        "Low Risk",
        "Easy to Invest",
      ],
      disadvantages: [
        "Returns may not beat inflation",
      ],
    },
    {
      name: "📊 Mutual Funds",
      returns: "10% - 15%",
      risk: "Medium",
      best: "Long-Term Investors",
      advantages: [
        "Professionally Managed",
        "Diversified Portfolio",
        "Higher Growth Potential",
      ],
      disadvantages: [
        "Market Risk",
      ],
    },
    {
      name: "📈 Stocks",
      returns: "12% - 20%",
      risk: "High",
      best: "Experienced Investors",
      advantages: [
        "High Return Potential",
        "Ownership in Companies",
      ],
      disadvantages: [
        "Very Volatile",
        "Requires Research",
      ],
    },
    {
      name: "🥇 Gold",
      returns: "6% - 9%",
      risk: "Medium",
      best: "Wealth Protection",
      advantages: [
        "Inflation Hedge",
        "Safe Haven Asset",
      ],
      disadvantages: [
        "Lower Long-Term Returns",
      ],
    },
    {
      name: "🏠 Real Estate",
      returns: "8% - 12%",
      risk: "Medium",
      best: "Long-Term Wealth",
      advantages: [
        "Rental Income",
        "Capital Appreciation",
      ],
      disadvantages: [
        "High Initial Investment",
        "Less Liquidity",
      ],
    },
    {
      name: "₿ Cryptocurrency",
      returns: "Highly Variable",
      risk: "Very High",
      best: "High-Risk Investors",
      advantages: [
        "Huge Growth Potential",
        "24/7 Market",
      ],
      disadvantages: [
        "Extremely Volatile",
        "Regulatory Risks",
      ],
    },
  ];

  return (
    <section className="bg-slate-950 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">
          Investment
          <span className="text-green-400"> Types</span>
        </h2>

        <p className="text-center text-gray-400 mt-5 text-lg max-w-3xl mx-auto">
          Compare popular investment options and understand which one suits your financial goals.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {investments.map((item, index) => (

            <div
              key={index}
              className="bg-slate-900 rounded-3xl border border-slate-700 p-8 hover:border-green-500 hover:scale-105 transition-all duration-300"
            >

              <h3 className="text-2xl font-bold text-green-400">
                {item.name}
              </h3>

              <div className="mt-6 space-y-3">

                <p className="text-white">
                  <span className="font-semibold">Average Return:</span> {item.returns}
                </p>

                <p className="text-white">
                  <span className="font-semibold">Risk:</span> {item.risk}
                </p>

                <p className="text-white">
                  <span className="font-semibold">Best For:</span> {item.best}
                </p>

              </div>

              <div className="mt-8">

                <h4 className="text-green-400 font-bold">
                  Advantages
                </h4>

                <ul className="mt-3 space-y-2 text-gray-300 list-disc list-inside">

                  {item.advantages.map((adv, i) => (
                    <li key={i}>{adv}</li>
                  ))}

                </ul>

              </div>

              <div className="mt-6">

                <h4 className="text-red-400 font-bold">
                  Disadvantages
                </h4>

                <ul className="mt-3 space-y-2 text-gray-300 list-disc list-inside">

                  {item.disadvantages.map((dis, i) => (
                    <li key={i}>{dis}</li>
                  ))}

                </ul>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default InvestmentTypes;