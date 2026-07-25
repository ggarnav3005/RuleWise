import { useState } from "react";
import { PiggyBank, TrendingUp, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

function SIPCalculator() {
  const [monthlySIP, setMonthlySIP] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const calculateSIP = () => {
    const P = Number(monthlySIP);
    const r = Number(rate) / 100 / 12;
    const n = Number(years) * 12;

    if (!P || !rate || !years) {
      setResult(null);
      return;
    }

    const futureValue =
      P *
      (((Math.pow(1 + r, n) - 1) / r) *
        (1 + r));

    const invested = P * n;

    const wealth = futureValue - invested;

    setResult({
      invested,
      wealth,
      futureValue,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <PiggyBank
          size={36}
          className="text-pink-400"
        />

        <div>
          <h2 className="text-3xl font-bold">
            SIP Calculator
          </h2>

          <p className="text-gray-400">
            Estimate your future wealth through
            monthly investments.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <div>
          <label className="text-gray-300 block mb-2">
            Monthly SIP (₹)
          </label>

          <input
            type="number"
            value={monthlySIP}
            onChange={(e) =>
              setMonthlySIP(e.target.value)
            }
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="5000"
          />
        </div>

        <div>
          <label className="text-gray-300 block mb-2">
            Annual Return (%)
          </label>

          <input
            type="number"
            value={rate}
            onChange={(e) =>
              setRate(e.target.value)
            }
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="12"
          />
        </div>

        <div>
          <label className="text-gray-300 block mb-2">
            Years
          </label>

          <input
            type="number"
            value={years}
            onChange={(e) =>
              setYears(e.target.value)
            }
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="10"
          />
        </div>

      </div>

      <button
        onClick={calculateSIP}
        className="primary-btn mt-8 w-full"
      >
        Calculate SIP
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-3 gap-6 mt-10"
        >

          <div className="glass-card p-6 text-center">
            <IndianRupee
              className="mx-auto text-blue-400 mb-3"
              size={36}
            />

            <h3 className="text-gray-400">
              Total Invested
            </h3>

            <h2 className="text-3xl font-bold text-blue-400 mt-3">
              ₹
              <CountUp
                end={Math.round(result.invested)}
                separator=","
                duration={2}
              />
            </h2>
          </div>

          <div className="glass-card p-6 text-center">
            <TrendingUp
              className="mx-auto text-green-400 mb-3"
              size={36}
            />

            <h3 className="text-gray-400">
              Wealth Gained
            </h3>

            <h2 className="text-3xl font-bold text-green-400 mt-3">
              ₹
              <CountUp
                end={Math.round(result.wealth)}
                separator=","
                duration={2}
              />
            </h2>
          </div>

          <div className="glass-card p-6 text-center">
            <PiggyBank
              className="mx-auto text-pink-400 mb-3"
              size={36}
            />

            <h3 className="text-gray-400">
              Future Value
            </h3>

            <h2 className="text-3xl font-bold text-pink-400 mt-3">
              ₹
              <CountUp
                end={Math.round(result.futureValue)}
                separator=","
                duration={2}
              />
            </h2>
          </div>

        </motion.div>
      )}
    </motion.div>
  );
}

export default SIPCalculator;