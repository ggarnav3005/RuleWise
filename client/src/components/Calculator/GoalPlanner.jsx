import { useState } from "react";
import { Target, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

function GoalPlanner() {
  const [goal, setGoal] = useState("");
  const [years, setYears] = useState("");
  const [rate, setRate] = useState("");
  const [monthly, setMonthly] = useState(null);

  const calculateGoal = () => {
    const futureValue = Number(goal);
    const annualRate = Number(rate) / 100;
    const time = Number(years);

    if (!futureValue || !annualRate || !time) {
      setMonthly(null);
      return;
    }

    const monthlyRate = annualRate / 12;
    const months = time * 12;

    const sip =
      futureValue /
      ((((Math.pow(1 + monthlyRate, months) - 1) /
        monthlyRate) *
        (1 + monthlyRate)));

    setMonthly(sip);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <Target
          className="text-cyan-400"
          size={36}
        />

        <div>
          <h2 className="text-3xl font-bold">
            Goal Planner
          </h2>

          <p className="text-gray-400">
            Find the monthly investment required
            to achieve your financial goal.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <div>
          <label className="block mb-2">
            Goal Amount (₹)
          </label>

          <input
            type="number"
            value={goal}
            onChange={(e)=>setGoal(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="1000000"
          />
        </div>

        <div>
          <label className="block mb-2">
            Years
          </label>

          <input
            type="number"
            value={years}
            onChange={(e)=>setYears(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="10"
          />
        </div>

        <div>
          <label className="block mb-2">
            Expected Return (%)
          </label>

          <input
            type="number"
            value={rate}
            onChange={(e)=>setRate(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="12"
          />
        </div>

      </div>

      <button
        onClick={calculateGoal}
        className="primary-btn mt-8 w-full"
      >
        Calculate Monthly Investment
      </button>

      {monthly && (

        <motion.div
          initial={{ scale:0.9 }}
          animate={{ scale:1 }}
          className="glass-card p-8 mt-10 text-center"
        >

          <TrendingUp
            size={40}
            className="mx-auto text-cyan-400 mb-4"
          />

          <h3 className="text-gray-400">
            Monthly Investment Needed
          </h3>

          <h1 className="text-5xl font-bold text-cyan-400 mt-4">
            ₹
            <CountUp
              end={Math.round(monthly)}
              separator=","
              duration={2}
            />
          </h1>

          <p className="text-gray-400 mt-5">
            Invest this amount every month to
            achieve your financial goal.
          </p>

        </motion.div>

      )}

    </motion.div>
  );
}

export default GoalPlanner;