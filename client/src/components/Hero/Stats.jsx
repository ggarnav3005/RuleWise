import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Calculator,
  Award,
} from "lucide-react";

function Stats() {
  const stats = [
    {
      icon: Users,
      value: "10K+",
      title: "Learners",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: TrendingUp,
      value: "₹50Cr+",
      title: "Investment Simulated",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Calculator,
      value: "100K+",
      title: "Calculations Performed",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Award,
      value: "99.9%",
      title: "Accuracy",
      color: "from-orange-500 to-yellow-500",
    },
  ];

  return (
    <section className="bg-slate-950 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >

          {stats.map((item, index) => {
            const Icon = item.icon;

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
                className="bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-3xl p-8 hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/20 transition-all"
              >

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center`}
                >
                  <Icon size={30} className="text-white" />
                </div>

                <h2 className="text-4xl font-extrabold text-white mt-6">
                  {item.value}
                </h2>

                <p className="text-gray-400 mt-2 text-lg">
                  {item.title}
                </p>

              </motion.div>
            );
          })}

        </motion.div>

      </div>
    </section>
  );
}

export default Stats;