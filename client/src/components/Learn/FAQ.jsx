import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "What is the Rule of 72?",
      answer:
        "The Rule of 72 estimates how many years it takes for an investment to double by dividing 72 by the annual interest rate.",
    },
    {
      question: "Is the Rule of 72 always accurate?",
      answer:
        "It is an approximation and works best for interest rates between 6% and 10%.",
    },
    {
      question: "What is Compound Interest?",
      answer:
        "Compound interest means earning interest on both your original investment and previously earned interest.",
    },
    {
      question: "Why should I start investing early?",
      answer:
        "Starting early allows compound interest to work for a longer period, significantly increasing wealth.",
    },
    {
      question: "What is an Emergency Fund?",
      answer:
        "An emergency fund is money set aside to cover unexpected expenses such as medical bills or job loss.",
    },
    {
      question: "Should I invest only in stocks?",
      answer:
        "No. Diversifying across different investment types reduces overall risk.",
    },
  ];

  const [active, setActive] = useState(null);

  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-white">
          Frequently Asked
          <span className="text-green-400"> Questions</span>
        </h2>

        <div className="mt-16 space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden"
            >
              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-white text-lg font-semibold">
                  {faq.question}
                </span>

                <span className="text-green-400 text-2xl">
                  {active === index ? "−" : "+"}
                </span>
              </button>

              {active === index && (
                <div className="px-6 pb-6 text-gray-300 leading-7">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;