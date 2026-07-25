function GrowthCard({ years }) {
  return (
    <div className="mt-10 bg-slate-800 border border-slate-700 rounded-3xl p-8">

      <h2 className="text-2xl text-white font-bold">
        📈 Investment Growth
      </h2>

      <p className="text-gray-400 mt-2">
        Visual representation using the Rule of 72
      </p>

      {years ? (

        <div className="mt-8">

          <div className="flex flex-col items-center">

            <div className="bg-green-500 text-black font-bold px-8 py-4 rounded-xl text-2xl">
              ₹100
            </div>

            <div className="text-green-400 text-4xl my-6">
              ↓
            </div>

            <div className="bg-blue-500 text-white font-bold px-8 py-4 rounded-xl text-2xl">
              ₹200
            </div>

          </div>

          <div className="mt-8 text-center">

            <h3 className="text-green-400 text-3xl font-bold">
              Doubles in {years} Years
            </h3>

            <p className="text-gray-400 mt-3">
              According to the Rule of 72
            </p>

          </div>

        </div>

      ) : (

        <div className="mt-8 text-center text-gray-500">

          Enter an interest rate to see the investment growth.

        </div>

      )}

    </div>
  );
}

export default GrowthCard;