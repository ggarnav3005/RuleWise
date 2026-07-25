import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import CalculatorHero from "../components/Calculator/CalculatorHero";
import CalculatorCards from "../components/Calculator/CalculatorCards";

import Rule72Calculator from "../components/Calculator/Rule72Calculator";
import CompoundCalculator from "../components/Calculator/CompoundCalculator";
import SIPCalculator from "../components/Calculator/SIPCalculator";
import EMICalculator from "../components/Calculator/EMICalculator";
import GoalPlanner from "../components/Calculator/GoalPlanner";
import BudgetPlanner from "../components/Calculator/BudgetPlanner";

function Calculator() {
  const [activeCalculator, setActiveCalculator] =
    useState("rule72");

  const renderCalculator = () => {
    switch (activeCalculator) {
      case "rule72":
        return <Rule72Calculator />;

      case "compound":
        return <CompoundCalculator />;

      case "sip":
        return <SIPCalculator />;

      case "emi":
        return <EMICalculator />;

      case "goal":
        return <GoalPlanner />;

      case "budget":
        return <BudgetPlanner />;

      default:
        return <Rule72Calculator />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <CalculatorHero />

      <section className="max-w-7xl mx-auto px-6">

        <CalculatorCards
          activeCalculator={activeCalculator}
          setActiveCalculator={setActiveCalculator}
        />

      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">

        {renderCalculator()}

      </section>

      <Footer />

    </div>
  );
}

export default Calculator;