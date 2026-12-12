// import { Routes, Route } from "react-router-dom";
// import Nav from "./components/Nav";
// import Hero from "./components/Hero";
// import Work from "./components/Work";
// import About from "./components/About";
// import Contact from "./components/Contact";
// import ProjectDetail from "./pages/ProjectDetail";
// import NotFound from "./pages/NotFound";

// function Home() {
//   return (
//     <>
//       <Hero />
//       <Work />
//       <About />
//       <Contact />
//     </>
//   );
// }

// export default function App() {
//   return (
//     <>
//       <Nav />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/work/:id" element={<ProjectDetail />} />
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </>
//   );
// }

// another

import { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Contact />
    </>
  );
}

export default function App() {
  const location = useLocation();
  // displayLocation = jo page abhi screen pe dikh raha hai (transition ke beech mein purana rehta hai)
  const [displayLocation, setDisplayLocation] = useState(location);
  const overlayRef = useRef(null);

  useEffect(() => {
    // sirf hash change (jaise /#about) pe transition nahi chahiye
    if (location.pathname === displayLocation.pathname) {
      setDisplayLocation(location);
      return;
    }

    const overlay = overlayRef.current;
    const tl = gsap.timeline();

    tl.set(overlay, { xPercent: -100, display: "block" })
      // 1) panel left se aakar poori screen cover karta hai
      .to(overlay, { xPercent: 0, duration: 0.6, ease: "power3.inOut" }) // <-- SPEED: aane ka time
      // 2) screen cover hone ke baad naya page swap hota hai
      .add(() => {
        setDisplayLocation(location);
        setTimeout(() => {
          if (location.hash) {
            document.querySelector(location.hash)?.scrollIntoView();
          } else {
            window.scrollTo(0, 0);
          }
        }, 50);
      })
      // 3) panel right side se bahar nikal jata hai
      .to(overlay, { xPercent: -100, duration: 0.9, ease: "power3.inOut", delay: 0.1 }) // <-- SPEED: jaane ka time
      .set(overlay, { display: "none" });
  }, [location]);

  return (
    <>
      <Nav />
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* ===== TRANSITION PANEL ===== */}
      {/* zIndex 200 isliye hai kyunki Nav ka z-[100] hai, panel Nav ke upar bhi aana chahiye */}
      <div
        ref={overlayRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          background: "#ff2d2d", // <-- colour yahan se change hoga
          display: "none",
        }}
      />
    </>
  );
}