function SimulatorHero() {
  return (
    <section className="bg-slate-950 text-white py-20 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full">
            Investment Simulator
          </span>

          <h1 className="text-6xl font-bold mt-8">
            Simulate Your
            <span className="text-green-400"> Wealth Growth</span>
          </h1>

          <p className="text-xl text-gray-400 mt-6 max-w-3xl mx-auto leading-8">
            Estimate how your investments can grow over time using
            compound interest and monthly SIP contributions.
          </p>

        </div>

      </div>
    </section>
  );
}

export default SimulatorHero;