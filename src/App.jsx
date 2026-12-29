import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HeroSection from "./HeroSection";
import WhoWeAre from "./WhoWeAre";
import About from "./About";
import Benefits from "./Benefits";
import Contacts from "./Contacts";
import Footer from "./Footer";
import Thankyou from "./Thankyou";
import Founder from "./Founder";
import HowWeAreDifferent from "./HowWeAreDifferent ";

function Home() {
  return (
    <>
      <HeroSection />
      <WhoWeAre />
      <About />
      <Benefits />
      <Founder />
      <HowWeAreDifferent />
      <Contacts />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        {/* Thank You Page */}
        <Route path="/thankyou" element={<Thankyou />} />
      </Routes>
    </Router>
  );
}

export default App;
