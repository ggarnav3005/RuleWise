import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

function GrowthChart({ data }) {
  if (!data || !data.chartData) return null;

  return (
    <section className="mt-12">

      <div className="bg-slate-900 rounded-3xl border border-slate-700 p-8">

        <h2 className="text-3xl font-bold text-white mb-8">
          Investment Growth Chart
        </h2>

        <div style={{ width: "100%", height: 400 }}>

          <ResponsiveContainer>

            <LineChart data={data.chartData}>

              <CartesianGrid stroke="#334155" />

              <XAxis
                dataKey="year"
                stroke="#ffffff"
              />

              <YAxis
                stroke="#ffffff"
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#22c55e"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </section>
  );
}

export default GrowthChart;