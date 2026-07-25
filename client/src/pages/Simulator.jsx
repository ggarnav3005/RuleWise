import { useState } from "react";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar/Navbar";
import SimulatorHero from "../components/Simulator/SimulatorHero";
import SimulatorForm from "../components/Simulator/SimulatorForm";
import SimulatorResults from "../components/Simulator/SimulatorResults";
import GrowthChart from "../components/Simulator/GrowthChart";
import GrowthTable from "../components/Simulator/GrowthTable";
import DownloadPDF from "../components/Simulator/DownloadPDF";

function Simulator() {
  const [result, setResult] = useState(null);

  const calculateInvestment = (data) => {
    const principal = data.principal;
    const annualRate = data.rate / 100;
    const years = data.years;
    const monthlySIP = data.sip;

    const months = years * 12;
    const monthlyRate = annualRate / 12;

    const principalGrowth =
      principal * Math.pow(1 + monthlyRate, months);

    let sipGrowth = 0;

    if (monthlyRate > 0) {
      sipGrowth =
        monthlySIP *
        ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    } else {
      sipGrowth = monthlySIP * months;
    }

    const finalAmount = principalGrowth + sipGrowth;

    const totalInvested =
      principal + monthlySIP * months;

    const profit =
      finalAmount - totalInvested;

    const chartData = [];

    for (let year = 1; year <= years; year++) {
      const totalMonths = year * 12;

      const principalValue =
        principal *
        Math.pow(1 + monthlyRate, totalMonths);

      let sipValue = 0;

      if (monthlyRate > 0) {
        sipValue =
          monthlySIP *
          ((Math.pow(1 + monthlyRate, totalMonths) - 1) /
            monthlyRate);
      } else {
        sipValue = monthlySIP * totalMonths;
      }

      chartData.push({
        year: `Year ${year}`,
        amount: Math.round(principalValue + sipValue),
      });
    }

    setResult({
      ...data,
      finalAmount,
      totalInvested,
      profit,
      chartData,
    });

    toast.success("Investment simulation completed!");
  };

  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />

      <SimulatorHero />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            <SimulatorForm
              onSimulate={calculateInvestment}
            />

            <SimulatorResults
              data={result}
            />
          </div>

          <div className="mt-8 flex justify-center">
            <DownloadPDF data={result} />
          </div>

          <GrowthChart data={result} />

          <GrowthTable data={result} />
        </div>
      </section>
    </div>
  );
}

export default Simulator;