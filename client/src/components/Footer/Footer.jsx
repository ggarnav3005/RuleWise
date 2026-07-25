import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  BookOpen,
  Calculator,
  TrendingUp,
  Brain,
  Home,
  Send,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Footer() {
  const quickLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Learn", path: "/learn", icon: BookOpen },
    { name: "Calculator", path: "/calculator", icon: Calculator },
    { name: "Simulator", path: "/simulator", icon: TrendingUp },
    { name: "Quiz", path: "/quiz", icon: Brain },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-24">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-4 gap-12">

          {/* Brand */}

          <div>

            <h1 className="text-3xl font-extrabold text-white">
              Rule
              <span className="text-green-400">Wise</span>
            </h1>

            <p className="text-gray-400 mt-5 leading-7">
              Helping everyone understand investing through
              interactive learning, financial calculators,
              simulations and quizzes.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h2 className="text-xl font-semibold text-white mb-6">
              Quick Links
            </h2>

            <div className="space-y-4">

              {quickLinks.map((item) => {

                const Icon = item.icon;

                return (

                  <NavLink
                    key={item.name}
                    to={item.path}
                    className="flex items-center gap-3 text-gray-400 hover:text-green-400 transition duration-300"
                  >

                    <Icon size={18} />

                    {item.name}

                    <ArrowUpRight size={15} />

                  </NavLink>

                );

              })}

            </div>

          </div>

          {/* Features */}

          <div>

            <h2 className="text-xl font-semibold text-white mb-6">
              Platform Features
            </h2>

            <div className="space-y-3 text-gray-400">

              <p>✔ Rule of 72 Calculator</p>
              <p>✔ Compound Interest Calculator</p>
              <p>✔ Investment Simulator</p>
              <p>✔ PDF Reports</p>
              <p>✔ Financial Learning</p>
              <p>✔ Interactive Quiz</p>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h2 className="text-xl font-semibold text-white mb-6">
              Contact
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-3 text-gray-400">

                <Mail size={18} className="text-green-400"/>

                support@rulewise.com

              </div>

              <div className="flex items-center gap-3 text-gray-400">

                <Phone size={18} className="text-green-400"/>

                +91 98765 43210

              </div>

              <div className="flex items-center gap-3 text-gray-400">

                <MapPin size={18} className="text-green-400"/>

                Mumbai, India

              </div>

            </div>

            {/* Newsletter */}

            <div className="mt-8">

              <h3 className="text-white font-semibold mb-3">
                Stay Updated
              </h3>

              <div className="flex">

                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 px-4 py-3 rounded-l-xl bg-slate-900 border border-slate-700 outline-none text-white"
                />

                <button
                  className="bg-green-500 hover:bg-green-400 px-5 rounded-r-xl transition"
                >
                  <Send className="text-black" size={18}/>
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 RuleWise. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Built with ❤️ using React, Tailwind CSS & Framer Motion
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;