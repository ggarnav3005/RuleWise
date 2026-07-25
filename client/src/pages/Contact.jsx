import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import ContactHero from "../components/Contact/ContactHero";
import ContactInfo from "../components/Contact/ContactInfo";
import ContactForm from "../components/Contact/ContactForm";
import FAQ from "../components/Contact/FAQ";
import Map from "../components/Contact/Map";

function Contact() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <ContactHero />

      <ContactInfo />

      <ContactForm />

      <FAQ />

      <Map />

      <Footer />

    </div>
  );
}

export default Contact;