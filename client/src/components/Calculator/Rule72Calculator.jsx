import { useState } from "react";
import { Calculator, TrendingUp, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

function Rule72Calculator() {
  const [rate, setRate] = useState("");
  const [years, setYears] = useState(null);

  const calculate = () => {
    const r = parseFloat(rate);

    if (!r || r <= 0) {
      setYears(null);
      return;
    }

    setYears((72 / r).toFixed(2));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <Calculator className="text-green-400" size={34} />
        <div>
          <h2 className="text-3xl font-bold text-white">
            Rule of 72 Calculator
          </h2>

          <p className="text-gray-400">
            Estimate how long your investment takes to double.
          </p>
        </div>
      </div>

      <div className="space-y-6">

        <div>
          <label className="block text-gray-300 mb-2">
            Annual Interest Rate (%)
          </label>

          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Example: 12"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:border-green-400 outline-none"
          />
        </div>

        <button
          onClick={calculate}
          className="primary-btn w-full"
        >
          Calculate
        </button>

        {years && (
          <>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="glass-card p-6 text-center border border-green-500/30"
            >
              <TrendingUp
                size={42}
                className="mx-auto text-green-400 mb-3"
              />

              <h3 className="text-gray-400">
                Investment Doubles In
              </h3>

              <h1 className="text-5xl font-bold text-green-400 mt-3">
                {years} Years
              </h1>
            </motion.div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-white mb-3">
                Formula
              </h3>

              <p className="text-gray-300">
                Years = 72 ÷ Interest Rate
              </p>

              <p className="text-green-400 font-bold mt-2">
                72 ÷ {rate} = {years}
              </p>
            </div>

            <div className="glass-card p-6 flex gap-4">
              <Lightbulb
                className="text-yellow-400 mt-1"
                size={28}
              />

              <div>
                <h3 className="font-semibold text-white">
                  Investment Tip
                </h3>

                <p className="text-gray-400 mt-2">
                  If your investment earns{" "}
                  <span className="text-green-400 font-semibold">
                    {rate}%
                  </span>{" "}
                  annually, it will approximately double every{" "}
                  <span className="text-green-400 font-semibold">
                    {years} years
                  </span>{" "}
                  according to the Rule of 72.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

export default Rule72Calculator;