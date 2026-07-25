import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function GrowthChart({ years }) {
  if (!years) return null;

  const totalYears = Math.ceil(parseFloat(years));

  const data = [];

  for (let i = 0; i <= totalYears; i++) {
    data.push({
      year: i,
      value: Math.round(100 * Math.pow(2, i / totalYears)),
    });
  }

  return (
    <div className="mt-10 bg-slate-800 border border-slate-700 rounded-3xl p-8">

      <h2 className="text-2xl font-bold text-white">
        📈 Investment Growth Chart
      </h2>

      <p className="text-gray-400 mt-2">
        Growth of ₹100 according to the Rule of 72
      </p>

      <div className="mt-8 h-80">

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

            <XAxis
              dataKey="year"
              stroke="#94a3b8"
              label={{
                value: "Years",
                position: "insideBottom",
                offset: -5,
              }}
            />

            <YAxis
              stroke="#94a3b8"
              label={{
                value: "Investment Value (₹)",
                angle: -90,
                position: "insideLeft",
              }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#22c55e"
              strokeWidth={4}
              dot={{ r: 5 }}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default GrowthChart;