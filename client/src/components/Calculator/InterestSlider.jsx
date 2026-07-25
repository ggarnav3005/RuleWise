function InterestSlider({ interestRate, setInterestRate }) {
  return (
    <div className="mt-8">

      <div className="flex justify-between items-center mb-3">

        <h3 className="text-white font-semibold">
          Interest Rate
        </h3>

        <span className="bg-green-500 text-black px-4 py-1 rounded-full font-bold">
          {interestRate || 0}%
        </span>

      </div>

      <input
        type="range"
        min="1"
        max="20"
        step="0.5"
        value={interestRate || 1}
        onChange={(e) => setInterestRate(e.target.value)}
        className="w-full accent-green-500 cursor-pointer"
      />

      <div className="flex justify-between text-gray-500 text-sm mt-2">

        <span>1%</span>

        <span>10%</span>

        <span>20%</span>

      </div>

    </div>
  );
}

export default InterestSlider;