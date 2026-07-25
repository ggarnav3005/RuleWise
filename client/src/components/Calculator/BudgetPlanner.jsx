import { useState } from "react";
import { Wallet, PiggyBank, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

function BudgetPlanner() {
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [result, setResult] = useState(null);

  const calculateBudget = () => {
    const monthlyIncome = Number(income);
    const monthlyExpenses = Number(expenses);

    if (!monthlyIncome || monthlyExpenses < 0) {
      setResult(null);
      return;
    }

    const savings = monthlyIncome - monthlyExpenses;
    const savingsRate = (savings / monthlyIncome) * 100;

    setResult({
      savings,
      savingsRate,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <Wallet size={36} className="text-purple-400" />

        <div>
          <h2 className="text-3xl font-bold">
            Budget Planner
          </h2>

          <p className="text-gray-400">
            Track your monthly income, expenses and savings.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 text-gray-300">
            Monthly Income (₹)
          </label>

          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="50000"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block mb-2 text-gray-300">
            Monthly Expenses (₹)
          </label>

          <input
            type="number"
            value={expenses}
            onChange={(e) => setExpenses(e.target.value)}
            placeholder="30000"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
          />
        </div>

      </div>

      <button
        onClick={calculateBudget}
        className="primary-btn w-full mt-8"
      >
        Analyze Budget
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-2 gap-6 mt-10"
        >

          <div className="glass-card p-6 text-center">
            <PiggyBank
              size={40}
              className="mx-auto text-green-400 mb-3"
            />

            <h3 className="text-gray-400">
              Monthly Savings
            </h3>

            <h2 className="text-4xl font-bold text-green-400 mt-3">
              ₹
              <CountUp
                end={Math.round(result.savings)}
                separator=","
                duration={2}
              />
            </h2>
          </div>

          <div className="glass-card p-6 text-center">
            <TrendingDown
              size={40}
              className="mx-auto text-purple-400 mb-3"
            />

            <h3 className="text-gray-400">
              Savings Rate
            </h3>

            <h2 className="text-4xl font-bold text-purple-400 mt-3">
              <CountUp
                end={result.savingsRate}
                decimals={1}
                duration={2}
              />
              %
            </h2>
          </div>

        </motion.div>
      )}
    </motion.div>
  );
}

export default BudgetPlanner;