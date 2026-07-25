function GrowthTable({ data }) {

  if (!data || !data.chartData) return null;

  return (
    <section className="mt-12">

      <div className="bg-slate-900 rounded-3xl border border-slate-700 p-8">

        <h2 className="text-3xl font-bold text-white mb-8">
          Year-by-Year Growth
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-700">

                <th className="text-left py-4 text-green-400">
                  Year
                </th>

                <th className="text-right py-4 text-green-400">
                  Invested
                </th>

                <th className="text-right py-4 text-green-400">
                  Estimated Value
                </th>

                <th className="text-right py-4 text-green-400">
                  Profit
                </th>

              </tr>

            </thead>

            <tbody>

              {data.chartData.map((item, index) => {

                const invested =
                  data.principal +
                  data.sip * ((index + 1) * 12);

                const profit =
                  item.amount - invested;

                return (

                  <tr
                    key={index}
                    className="border-b border-slate-800 hover:bg-slate-800 transition"
                  >

                    <td className="py-4 text-white">
                      {index + 1}
                    </td>

                    <td className="py-4 text-right text-gray-300">
                      ₹ {invested.toLocaleString()}
                    </td>

                    <td className="py-4 text-right text-green-400 font-semibold">
                      ₹ {item.amount.toLocaleString()}
                    </td>

                    <td className="py-4 text-right text-yellow-400 font-semibold">
                      ₹ {profit.toLocaleString()}
                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}

export default GrowthTable;