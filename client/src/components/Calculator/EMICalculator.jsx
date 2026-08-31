import { useState } from "react";
import { ReceiptIndianRupee, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

function EMICalculator() {
  const [loan, setLoan] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = () => {
    setError("");

    const P = parseFloat(loan);
    const annualRate = parseFloat(rate);
    const tenureYears = parseFloat(years);

    // Validation
    if (
      isNaN(P) ||
      isNaN(annualRate) ||
      isNaN(tenureYears)
    ) {
      setResult(null);
      setError("Please enter all the required values.");
      return;
    }

    if (P <= 0) {
      setResult(null);
      setError("Loan amount must be greater than ₹0.");
      return;
    }

    if (annualRate < 0) {
      setResult(null);
      setError("Interest rate cannot be negative.");
      return;
    }

    if (tenureYears <= 0) {
      setResult(null);
      setError("Loan tenure must be greater than 0.");
      return;
    }

    if (annualRate > 100) {
      setResult(null);
      setError("Please enter a valid interest rate.");
      return;
    }

    const N = Math.round(tenureYears * 12);
    const monthlyRate = annualRate / 100 / 12;

    let emi;

    // Handle 0% interest separately
    if (monthlyRate === 0) {
      emi = P / N;
    } else {
      const factor = Math.pow(1 + monthlyRate, N);

      emi = (P * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * N;
    const totalInterest = totalPayment - P;

    setResult({
      emi,
      totalPayment,
      interest: totalInterest,
      months: N,
    });
  };

  const resetCalculator = () => {
    setLoan("");
    setRate("");
    setYears("");
    setResult(null);
    setError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <ReceiptIndianRupee
          size={36}
          className="text-yellow-400"
        />

        <div>
          <h2 className="text-3xl font-bold">
            EMI Calculator
          </h2>

          <p className="text-gray-400">
            Calculate your monthly loan repayment.
          </p>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Loan Amount */}
        <div>
          <label className="block mb-2 text-gray-300">
            Loan Amount (₹)
          </label>

          <input
            type="number"
            min="1"
            step="1000"
            value={loan}
            onChange={(e) => {
              setLoan(e.target.value);
              setError("");
            }}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-yellow-400 transition"
            placeholder="500000"
          />
        </div>

        {/* Interest Rate */}
        <div>
          <label className="block mb-2 text-gray-300">
            Interest Rate (% per year)
          </label>

          <input
            type="number"
            min="0"
            step="0.01"
            value={rate}
            onChange={(e) => {
              setRate(e.target.value);
              setError("");
            }}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-yellow-400 transition"
            placeholder="8.5"
          />
        </div>

        {/* Tenure */}
        <div>
          <label className="block mb-2 text-gray-300">
            Loan Tenure (Years)
          </label>

          <input
            type="number"
            min="1"
            step="0.5"
            value={years}
            onChange={(e) => {
              setYears(e.target.value);
              setError("");
            }}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-yellow-400 transition"
            placeholder="20"
          />
        </div>

      </div>

      {/* Error */}
      {error && (
        <p className="text-red-400 mt-4 text-sm">
          {error}
        </p>
      )}

      {/* Buttons */}
      <div className="flex flex-col md:flex-row gap-4 mt-8">

        <button
          type="button"
          onClick={calculateEMI}
          className="primary-btn flex-1"
        >
          Calculate EMI
        </button>

        <button
          type="button"
          onClick={resetCalculator}
          className="px-6 py-3 rounded-xl border border-slate-700 text-gray-300 hover:bg-slate-800 transition"
        >
          Reset
        </button>

      </div>

      {/* Results */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mt-10"
        >

          {/* Monthly EMI */}
          <div className="glass-card p-6 text-center">
            <CreditCard
              className="mx-auto text-green-400 mb-3"
              size={36}
            />

            <h3 className="text-gray-400">
              Monthly EMI
            </h3>

            <h2 className="text-3xl font-bold text-green-400 mt-3">
              ₹
              <CountUp
                key={`emi-${result.emi}`}
                end={Math.round(result.emi)}
                separator=","
                duration={1.5}
              />
            </h2>
          </div>

          {/* Total Interest */}
          <div className="glass-card p-6 text-center">
            <ReceiptIndianRupee
              className="mx-auto text-yellow-400 mb-3"
              size={36}
            />

            <h3 className="text-gray-400">
              Total Interest
            </h3>

            <h2 className="text-3xl font-bold text-yellow-400 mt-3">
              ₹
              <CountUp
                key={`interest-${result.interest}`}
                end={Math.round(result.interest)}
                separator=","
                duration={1.5}
              />
            </h2>
          </div>

          {/* Total Payment */}
          <div className="glass-card p-6 text-center">
            <ReceiptIndianRupee
              className="mx-auto text-blue-400 mb-3"
              size={36}
            />

            <h3 className="text-gray-400">
              Total Payment
            </h3>

            <h2 className="text-3xl font-bold text-blue-400 mt-3">
              ₹
              <CountUp
                key={`total-${result.totalPayment}`}
                end={Math.round(result.totalPayment)}
                separator=","
                duration={1.5}
              />
            </h2>
          </div>

        </motion.div>
      )}

      {/* Additional information */}
      {result && (
        <div className="mt-6 text-center text-gray-400 text-sm">
          Loan duration:{" "}
          <span className="text-white font-medium">
            {result.months} months
          </span>
        </div>
      )}
    </motion.div>
  );
}

export default EMICalculator;