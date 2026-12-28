import React, { useCallback, useState } from "react";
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
import Intro from "./Intro";

// Plays the intro first, then shows the page as it slides away.
// Skipped for visitors whose device asks for reduced motion.
function WithIntro({ children }) {
  const [phase, setPhase] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "intro"
  );
  const reveal = useCallback(() => setPhase((p) => (p === "intro" ? "reveal" : p)), []);
  const done = useCallback(() => setPhase("done"), []);
  return (
    <>
      {phase === "intro" ? <div className="min-h-screen bg-black" /> : children}
      {phase !== "done" && <Intro onReveal={reveal} onDone={done} />}
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <WithIntro>
              <HeroSection />
              <WhoWeAre />
              <About />
              <Benefits />
              <Founder/>
                            <HowWeAreDifferent/>

              <Contacts />
              <Footer />
            </WithIntro>
          }
        />
        {/* Thank You Page */}
        <Route path="/thankyou" element={<Thankyou />} />
      </Routes>
    </Router>
  );
}

export default App;
