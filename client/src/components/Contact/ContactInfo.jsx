import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "support@rulewise.com",
    link: "mailto:support@rulewise.com",
    color: "text-green-400",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
    link: "tel:+919876543210",
    color: "text-blue-400",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Mumbai, Maharashtra, India",
    link: "#",
    color: "text-pink-400",
  },
];

function ContactInfo() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-8">

          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={index}
                href={item.link}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
                className="glass-card p-8 text-center border border-slate-700 hover:border-green-400 transition-all duration-300"
              >
                <Icon
                  size={42}
                  className={`mx-auto mb-5 ${item.color}`}
                />

                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 break-words">
                  {item.value}
                </p>
              </motion.a>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default ContactInfo;