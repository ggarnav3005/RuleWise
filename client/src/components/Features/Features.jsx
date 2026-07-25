import { motion } from "framer-motion";
import {
  BookOpen,
  Calculator,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

function Features() {
  const features = [
    {
      title: "What is Rule of 72?",
      description:
        "Estimate how many years it takes for your investment to double using a simple mathematical rule.",
      icon: BookOpen,
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Easy Formula",
      description:
        "Years = 72 ÷ Annual Interest Rate. A quick way to compare investment opportunities.",
      icon: Calculator,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Investment Growth",
      description:
        "Visualize how compound interest grows your wealth over time using our interactive simulator.",
      icon: TrendingUp,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Smart Financial Learning",
      description:
        "Learn practical investment concepts through calculators, quizzes, and simulations.",
      icon: ShieldCheck,
      color: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >

          <span className="text-green-400 font-semibold uppercase tracking-widest">
            Features
          </span>

          <h2 className="text-5xl font-extrabold text-white mt-4">
            Everything You Need to Learn
            <span className="text-green-400"> Smart Investing</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
            RuleWise combines financial education, investment calculators,
            simulations, and interactive learning tools into one modern platform.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/20"
              >

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center`}
                >
                  <Icon size={30} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mt-8">
                  {feature.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {feature.description}
                </p>

                <button className="mt-8 flex items-center gap-2 text-green-400 font-semibold">
                  Learn More
                  <ArrowRight size={18} />
                </button>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Features;