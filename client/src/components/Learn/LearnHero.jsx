function LearnHero() {
  return (
    <section className="bg-slate-950 text-white py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full border border-green-500">
            📚 Financial Literacy Course
          </span>

          <h1 className="text-6xl font-bold mt-8 leading-tight">

            Learn the
            <span className="text-green-400">
              {" "}Rule of 72
            </span>

            <br />

            Like a Financial Expert

          </h1>

          <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto leading-9">

            Build a strong foundation in financial literacy.
            Learn the Rule of 72, Compound Interest,
            Inflation, Investment Types,
            Risk Management and much more through
            easy-to-understand lessons.

          </p>

          <div className="flex justify-center gap-6 mt-12">

            <button className="bg-green-500 hover:bg-green-600 transition duration-300 px-8 py-4 rounded-xl text-black font-bold">

              Start Learning

            </button>

            <button className="border border-green-500 hover:bg-green-500 hover:text-black transition duration-300 px-8 py-4 rounded-xl">

              Explore Topics

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default LearnHero;