import { useState } from "react";

function Inflation() {

  const [amount, setAmount] = useState(100);
  const [years, setYears] = useState(10);

  const inflationRate = 3;

  const futureValue =
    amount / Math.pow(1 + inflationRate / 100, years);

  return (
    <section className="bg-slate-950 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">

          Understanding
          <span className="text-green-400">
            {" "}Inflation
          </span>

        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto text-lg">

          Inflation slowly reduces the purchasing power of your money over time.

        </p>

        <div className="grid lg:grid-cols-2 gap-10 mt-16">

          {/* Left Card */}

          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

            <label className="text-white font-semibold">

              Today's Money (₹)

            </label>

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full mt-3 bg-slate-800 text-white rounded-xl p-4"
            />

            <label className="text-white font-semibold mt-8 block">

              Years

            </label>

            <input
              type="range"
              min="1"
              max="40"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full mt-4 accent-green-500"
            />

            <p className="text-center text-green-400 mt-3 text-xl font-bold">

              {years} Years

            </p>

          </div>

          {/* Right Card */}

          <div className="bg-green-500/10 border border-green-500 rounded-3xl p-8">

            <h3 className="text-green-400 text-3xl font-bold">

              Purchasing Power

            </h3>

            <div className="mt-10 text-center">

              <h4 className="text-white text-xl">

                Today

              </h4>

              <p className="text-5xl font-bold text-green-400 mt-2">

                ₹{amount}

              </p>

              <div className="text-5xl my-6">

                ↓

              </div>

              <h4 className="text-white text-xl">

                After {years} Years

              </h4>

              <p className="text-5xl font-bold text-red-400 mt-2">

                ₹{futureValue.toFixed(2)}

              </p>

              <p className="text-gray-400 mt-6 leading-8">

                Assuming an average annual inflation rate of 3%.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Inflation;