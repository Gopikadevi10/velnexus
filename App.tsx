import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import ProcessTimeline from "./components/ProcessTimeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://fonts.googleapis.com";
    document.head.appendChild(link);

    const link2 = document.createElement("link");
    link2.rel = "preconnect";
    link2.href = "https://fonts.gstatic.com";
    link2.crossOrigin = "anonymous";
    document.head.appendChild(link2);

    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(fontLink);

    document.documentElement.style.setProperty("--gold", "#F0A500");
    document.documentElement.style.setProperty("--gold-light", "#FFCC44");
    document.documentElement.style.setProperty("--fire", "#E8520A");
    document.documentElement.style.setProperty("--teal", "#00C2C7");
    document.documentElement.style.setProperty("--bg", "#080C14");
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#080C14",
        fontFamily: "'Inter', sans-serif",
        color: "#ffffff",
        overflowX: "hidden",
      }}
    >
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <ProcessTimeline />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}
