function CompoundInterest() {

  const growth = [
    { year: 1, amount: "₹10,800" },
    { year: 2, amount: "₹11,664" },
    { year: 3, amount: "₹12,597" },
    { year: 4, amount: "₹13,605" },
    { year: 5, amount: "₹14,693" },
  ];

  return (
    <section className="bg-slate-950 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">

          Compound
          <span className="text-green-400"> Interest</span>

        </h2>

        <p className="text-center text-gray-400 mt-6 max-w-3xl mx-auto text-lg">

          Compound Interest means you earn interest not only on your original
          investment but also on the interest that has already been added.

        </p>

        <div className="grid lg:grid-cols-2 gap-10 mt-16">

          {/* Left Side */}

          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

            <h3 className="text-3xl font-bold text-green-400">

              ₹10,000 Investment Growth

            </h3>

            <div className="mt-8 space-y-5">

              {growth.map((item) => (

                <div
                  key={item.year}
                  className="flex justify-between items-center bg-slate-800 rounded-xl p-5 hover:border hover:border-green-500 transition"
                >

                  <span className="text-white text-lg">
                    Year {item.year}
                  </span>

                  <span className="text-green-400 font-bold text-xl">
                    {item.amount}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Right Side */}

          <div className="space-y-8">

            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-700">

              <h3 className="text-green-400 text-2xl font-bold">
                Formula
              </h3>

              <p className="text-white text-3xl mt-6 font-bold">
                A = P (1 + r)<sup>t</sup>
              </p>

              <p className="text-gray-400 mt-5 leading-8">

                A = Final Amount

                <br />

                P = Principal

                <br />

                r = Interest Rate

                <br />

                t = Number of Years

              </p>

            </div>

            <div className="bg-green-500/10 rounded-3xl border border-green-500 p-8">

              <h3 className="text-green-400 text-2xl font-bold">

                💡 Did You Know?

              </h3>

              <p className="text-gray-300 mt-5 leading-8">

                Warren Buffett is often credited with calling Compound
                Interest the

                <span className="text-green-400 font-bold">

                  {" "}Eighth Wonder of the World.

                </span>

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CompoundInterest;