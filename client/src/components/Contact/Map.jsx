import { motion } from "framer-motion";
import { MapPinned } from "lucide-react";

function Map() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <div className="text-center mb-10">

            <MapPinned
              size={42}
              className="mx-auto text-green-400 mb-4"
            />

            <h2 className="text-4xl font-bold">
              Visit Our Location
            </h2>

            <p className="text-gray-400 mt-3">
              Mumbai, Maharashtra, India
            </p>

          </div>

          <div className="glass-card overflow-hidden rounded-3xl">

            <iframe
              title="RuleWise Location"
              src="https://www.google.com/maps?q=Mumbai,+Maharashtra,+India&output=embed"
              width="100%"
              height="500"
              loading="lazy"
              className="border-0"
            ></iframe>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Map;