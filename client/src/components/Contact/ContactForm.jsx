import { useState } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      toast.error("Please fill all the fields.");
      return;
    }

    toast.success("Message sent successfully! 🚀");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-10"
        >

          <h2 className="text-4xl font-bold text-center mb-2">
            Send us a Message
          </h2>

          <p className="text-center text-gray-400 mb-10">
            We'd love to hear your feedback, ideas or questions.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="bg-slate-900 border border-slate-700 rounded-xl p-4 focus:border-green-400 outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="bg-slate-900 border border-slate-700 rounded-xl p-4 focus:border-green-400 outline-none"
              />

            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 focus:border-green-400 outline-none"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 resize-none focus:border-green-400 outline-none"
            />

            <button
              type="submit"
              className="primary-btn w-full flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </button>

          </form>

        </motion.div>

      </div>
    </section>
  );
}

export default ContactForm;