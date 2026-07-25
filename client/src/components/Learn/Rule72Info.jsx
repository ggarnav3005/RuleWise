import { useState } from "react";

function Rule72Info() {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      title: "📘 What is Rule of 72?",
      content:
        "The Rule of 72 is a simple financial formula used to estimate how many years it will take for an investment to double at a fixed annual interest rate.",
    },
    {
      title: "🧮 Formula",
      content:
        "Years to Double = 72 ÷ Annual Interest Rate (%)\n\nExample:\n72 ÷ 8 = 9 Years",
    },
    {
      title: "📈 Example",
      content:
        "If you invest ₹10,000 at an annual return of 8%, your money will approximately double to ₹20,000 in about 9 years.",
    },
    {
      title: "⭐ Advantages",
      content:
        "• Very easy to remember\n• Quick estimate\n• Helps compare investments\n• Improves financial decision making",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-white">
          Understanding the
          <span className="text-green-400"> Rule of 72</span>
        </h2>

        <p className="text-gray-400 text-center mt-6 text-lg max-w-3xl mx-auto">
          Click on any card below to learn about one of the most powerful concepts in personal finance.
        </p>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">

          {cards.map((card, index) => (

            <div
              key={index}
              onClick={() => setActiveCard(index)}
              className={`cursor-pointer rounded-3xl p-8 border transition-all duration-300 ${
                activeCard === index
                  ? "bg-green-500 border-green-500 scale-105"
                  : "bg-slate-900 border-slate-700 hover:border-green-500"
              }`}
            >

              <h3
                className={`text-2xl font-bold ${
                  activeCard === index ? "text-black" : "text-white"
                }`}
              >
                {card.title}
              </h3>

              <p
                className={`mt-6 whitespace-pre-line leading-8 ${
                  activeCard === index
                    ? "text-black"
                    : "text-gray-400"
                }`}
              >
                {card.content}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Rule72Info;