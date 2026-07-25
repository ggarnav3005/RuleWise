import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Hero/Stats";
import Features from "../components/Features/Features";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <div className="bg-slate-950">

      <Navbar />

      <Hero />

      <Stats />

      <Features />

      <Footer />

    </div>
  );
}

export default Home;