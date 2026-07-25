import { useState } from "react";
import { ReceiptIndianRupee, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

function EMICalculator() {
  const [loan, setLoan] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const calculateEMI = () => {
    const P = Number(loan);
    const R = Number(rate) / 100 / 12;
    const N = Number(years) * 12;

    if (!P || !R || !N) {
      setResult(null);
      return;
    }

    const emi =
      (P * R * Math.pow(1 + R, N)) /
      (Math.pow(1 + R, N) - 1);

    const totalPayment = emi * N;
    const interest = totalPayment - P;

    setResult({
      emi,
      totalPayment,
      interest,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8"
    >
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

      <div className="grid md:grid-cols-3 gap-6">

        <div>
          <label className="block mb-2 text-gray-300">
            Loan Amount (₹)
          </label>

          <input
            type="number"
            value={loan}
            onChange={(e) => setLoan(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="500000"
          />
        </div>

        <div>
          <label className="block mb-2 text-gray-300">
            Interest Rate (%)
          </label>

          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="8.5"
          />
        </div>

        <div>
          <label className="block mb-2 text-gray-300">
            Loan Tenure (Years)
          </label>

          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3"
            placeholder="20"
          />
        </div>

      </div>

      <button
        onClick={calculateEMI}
        className="primary-btn mt-8 w-full"
      >
        Calculate EMI
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-3 gap-6 mt-10"
        >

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
                end={Math.round(result.emi)}
                separator=","
                duration={2}
              />
            </h2>
          </div>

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
                end={Math.round(result.interest)}
                separator=","
                duration={2}
              />
            </h2>
          </div>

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
                end={Math.round(result.totalPayment)}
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

export default EMICalculator;