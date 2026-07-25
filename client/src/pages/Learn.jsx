import Navbar from "../components/Navbar/Navbar";
import LearnHero from "../components/Learn/LearnHero";
import Rule72Info from "../components/Learn/Rule72Info";
import CompoundInterest from "../components/Learn/CompoundInterest";
import Inflation from "../components/Learn/Inflation";
import RiskMeter from "../components/Learn/RiskMeter";
import InvestmentTypes from "../components/Learn/InvestmentTypes";
import FinancialTips from "../components/Learn/FinancialTips";
import FAQ from "../components/Learn/FAQ";

function Learn() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />

      <LearnHero />

      <Rule72Info />

      <CompoundInterest />

      <Inflation />

      <RiskMeter />

      <InvestmentTypes />

      <FinancialTips />

      <FAQ />
    </div>
  );
}

export default Learn;