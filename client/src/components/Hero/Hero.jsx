import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, TrendingUp } from "lucide-react";
import heroImage from "../../assets/images/hero.png";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}

      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-green-500/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 py-24 relative">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Section */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 px-5 py-2 rounded-full">

              <TrendingUp size={18} />

              Financial Literacy Platform

            </div>

            <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight">

              Master Your

              <span className="text-green-400">
                {" "}Money
              </span>

              <br />

              One Rule at a Time.

            </h1>

            <p className="mt-8 text-lg text-gray-400 leading-8 max-w-xl">

              Learn the Rule of 72, calculate compound interest,
              simulate investments, generate professional reports,
              and become financially smarter with RuleWise.

            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 0px 25px rgba(34,197,94,0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black px-8 py-4 rounded-2xl font-semibold"
              >

                Get Started

                <ArrowRight size={20} />

              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 border border-slate-700 hover:border-green-400 hover:text-green-400 px-8 py-4 rounded-2xl"
              >

                <PlayCircle size={20} />

                Watch Demo

              </motion.button>

            </div>

          </motion.div>

          {/* Right Section */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >

            <motion.img
              src={heroImage}
              alt="Finance Illustration"
              className="w-full max-w-lg drop-shadow-[0_0_50px_rgba(34,197,94,0.25)]"
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating Card 1 */}

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute top-8 left-0 bg-slate-900/90 backdrop-blur-lg border border-slate-700 rounded-2xl p-4 shadow-xl"
            >

              <p className="text-gray-400 text-sm">
                Portfolio Growth
              </p>

              <h3 className="text-green-400 text-2xl font-bold">
                +18.4%
              </h3>

            </motion.div>

            {/* Floating Card 2 */}

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-10 right-0 bg-slate-900/90 backdrop-blur-lg border border-slate-700 rounded-2xl p-4 shadow-xl"
            >

              <p className="text-gray-400 text-sm">
                Estimated Wealth
              </p>

              <h3 className="text-white text-2xl font-bold">
                ₹10.8L
              </h3>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;