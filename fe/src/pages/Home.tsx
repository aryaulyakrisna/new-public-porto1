import { useLocation } from "react-router-dom";
import Achievements from "../components/Achievements";
import ContactMe from "../components/ContactMe";
import Experiences from "../components/Experiences";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import NavButton from "../components/NavButton";
import Projects from "../components/Projects";
import TechContainer from "../components/TechContainer";
import { useEffect } from "react";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const hashedVal = location.hash || "";
    if (!hashedVal) return;

    const element = document.querySelector(hashedVal as string);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <Header title="Arya Ulya Krisna" />
      <main className="w-full min-h-screen flex flex-col gap-12 items-center bg-transparent">
        <Hero />
        <Projects />
        <Experiences />
        <Achievements />
        <TechContainer />
        <ContactMe />
      </main>
      <Footer />
      <NavButton />
    </>
  );
};

export default Home;
