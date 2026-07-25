import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";

function ContactHero() {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background Glow */}

      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-blue-500/10" />

      <div className="relative max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">

              <Mail
                size={42}
                className="text-green-400"
              />

            </div>

          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-heading">
            Get In Touch
          </h1>

          <p className="max-w-3xl mx-auto text-xl text-gray-400 leading-8">
            Have questions about RuleWise, our financial calculators,
            investment simulator, or learning resources?
            We'd love to hear from you.
          </p>

          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="mt-10 flex justify-center"
          >

            <MessageCircle
              size={34}
              className="text-green-400"
            />

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default ContactHero;