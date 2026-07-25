import {
  Landmark,
  Calculator,
  PiggyBank,
  ReceiptIndianRupee,
  Target,
  Wallet,
} from "lucide-react";

const calculators = [
  {
    id: "rule72",
    title: "Rule of 72",
    description: "Estimate how long your investment takes to double.",
    icon: Landmark,
    color: "text-green-400",
  },
  {
    id: "compound",
    title: "Compound Interest",
    description: "Calculate long-term investment growth.",
    icon: Calculator,
    color: "text-blue-400",
  },
  {
    id: "sip",
    title: "SIP Calculator",
    description: "Estimate wealth from monthly SIP investments.",
    icon: PiggyBank,
    color: "text-pink-400",
  },
  {
    id: "emi",
    title: "EMI Calculator",
    description: "Know your monthly loan repayment instantly.",
    icon: ReceiptIndianRupee,
    color: "text-yellow-400",
  },
  {
    id: "goal",
    title: "Goal Planner",
    description: "Plan savings for your future goals.",
    icon: Target,
    color: "text-cyan-400",
  },
  {
    id: "budget",
    title: "Budget Planner",
    description: "Track income, expenses and savings.",
    icon: Wallet,
    color: "text-purple-400",
  },
];

function CalculatorCards({ activeCalculator, setActiveCalculator }) {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

      {calculators.map((calculator) => {

        const Icon = calculator.icon;

        const active = activeCalculator === calculator.id;

        return (

          <button
            key={calculator.id}
            onClick={() => setActiveCalculator(calculator.id)}
            className={`
              text-left
              glass-card
              p-8
              transition-all
              duration-300
              hover:scale-105
              hover:border-green-400
              hover:shadow-2xl
              hover:shadow-green-500/20

              ${
                active
                  ? "border-green-400 ring-2 ring-green-500/40"
                  : ""
              }
            `}
          >

            <Icon
              size={42}
              className={`${calculator.color} mb-6`}
            />

            <h2 className="text-2xl font-bold text-white mb-3">
              {calculator.title}
            </h2>

            <p className="text-gray-400 leading-relaxed">
              {calculator.description}
            </p>

          </button>

        );

      })}

    </div>
  );
}

export default CalculatorCards;