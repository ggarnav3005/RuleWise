import { useState } from "react";

function SimulatorForm({ onSimulate }) {

  const [formData, setFormData] = useState({
    principal: "",
    rate: "",
    years: "",
    sip: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSimulate({
      principal: Number(formData.principal),
      rate: Number(formData.rate),
      years: Number(formData.years),
      sip: Number(formData.sip),
    });
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-700 p-8">

      <h2 className="text-3xl font-bold text-white mb-8">
        Investment Details
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>

          <label className="text-gray-300 block mb-2">
            Initial Investment (₹)
          </label>

          <input
            type="number"
            name="principal"
            value={formData.principal}
            onChange={handleChange}
            placeholder="100000"
            className="w-full bg-slate-800 text-white rounded-xl p-4 border border-slate-700 focus:border-green-500 outline-none"
          />

        </div>

        <div>

          <label className="text-gray-300 block mb-2">
            Annual Return (%)
          </label>

          <input
            type="number"
            name="rate"
            value={formData.rate}
            onChange={handleChange}
            placeholder="12"
            className="w-full bg-slate-800 text-white rounded-xl p-4 border border-slate-700 focus:border-green-500 outline-none"
          />

        </div>

        <div>

          <label className="text-gray-300 block mb-2">
            Investment Period (Years)
          </label>

          <input
            type="number"
            name="years"
            value={formData.years}
            onChange={handleChange}
            placeholder="15"
            className="w-full bg-slate-800 text-white rounded-xl p-4 border border-slate-700 focus:border-green-500 outline-none"
          />

        </div>

        <div>

          <label className="text-gray-300 block mb-2">
            Monthly SIP (₹)
          </label>

          <input
            type="number"
            name="sip"
            value={formData.sip}
            onChange={handleChange}
            placeholder="5000"
            className="w-full bg-slate-800 text-white rounded-xl p-4 border border-slate-700 focus:border-green-500 outline-none"
          />

        </div>

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-4 rounded-xl transition"
        >
          Simulate Investment
        </button>

      </form>

    </div>
  );
}

export default SimulatorForm;