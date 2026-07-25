function Logo() {
  return (
    <div className="flex items-center gap-3 cursor-pointer">

      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30">

        <span className="text-black font-extrabold text-xl">
          R
        </span>

      </div>

      <div>

        <h1 className="text-2xl font-extrabold tracking-wide text-white">

          Rule
          <span className="text-green-400">
            Wise
          </span>

        </h1>

        <p className="text-xs text-gray-400 -mt-1">
          Financial Literacy Platform
        </p>

      </div>

    </div>
  );
}

export default Logo;