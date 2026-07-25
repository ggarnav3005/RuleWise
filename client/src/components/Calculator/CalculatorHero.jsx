import { Calculator } from "lucide-react";

function CalculatorHero() {
  return (
    <section className="relative overflow-hidden py-24">

      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">

        <div className="inline-flex items-center gap-3 bg-slate-900/70 border border-green-500/30 px-5 py-3 rounded-full mb-8">

          <Calculator className="text-green-400" size={24} />

          <span className="text-green-300 font-semibold">
            RuleWise Financial Toolkit
          </span>

        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">

          Financial
          <span className="text-green-400"> Calculators</span>

        </h1>

        <p className="text-gray-400 text-lg mt-6 max-w-3xl mx-auto leading-relaxed">

          Calculate investments, loans, savings, goals and budgets
          using professional financial tools built directly into
          RuleWise.

        </p>

      </div>

    </section>
  );
}

export default CalculatorHero;