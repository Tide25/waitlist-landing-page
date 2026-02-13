import CTA from "./components/CTA";
import Expert from "./components/Expert";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import Stats from "./components/Stats";
import Testimonial from "./components/Testimonial";

export default function Home() {
  return (
    <main>
      <Header/>
      <Hero/>
      <Problems/>
      <Expert/>
      <Stats/>
      <Testimonial/>
      <CTA/>
      <Footer/>
    </main>
  );
}
