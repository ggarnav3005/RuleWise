import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is RuleWise?",
    answer:
      "RuleWise is a financial education platform that helps users learn investing through calculators, simulations, quizzes, and interactive lessons.",
  },
  {
    question: "Is RuleWise free to use?",
    answer:
      "Yes. All educational resources and calculators are completely free.",
  },
  {
    question: "Can I trust the calculator results?",
    answer:
      "The calculators use standard financial formulas and are designed for educational and planning purposes.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. You can explore the platform without signing up.",
  },
  {
    question: "How can I contact the team?",
    answer:
      "Use the contact form above or email us directly.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            Frequently Asked Questions
          </h2>

          <p className="text-center text-gray-400 mb-10">
            Find quick answers to common questions.
          </p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card"
            >
              <button
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
                className="w-full flex justify-between items-center p-6"
              >
                <span className="font-semibold text-left">
                  {faq.question}
                </span>

                {open === index ? (
                  <ChevronUp className="text-green-400" />
                ) : (
                  <ChevronDown className="text-green-400" />
                )}
              </button>

              {open === index && (
                <div className="px-6 pb-6 text-gray-400">
                  {faq.answer}
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;