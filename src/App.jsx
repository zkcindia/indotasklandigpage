// // src/App.jsx
// import React, { useState, useMemo } from "react";
// import { motion } from "framer-motion";
// import Navbar from "./components/landing/Navbar";
// import HeroSection from "./components/landing/HeroSection";
// import FeaturesSection from "./components/landing/FeaturesSection";
// import LiveDemoSection from "./components/landing/LiveDemoSection";
// import PricingSection from "./components/landing/PricingSection";
// import CTASection from "./components/landing/CTASection";
// import Footer from "./components/landing/Footer";
// import Advantage from "./components/landing/Advantage";
// import OrganizeTasksSection from "./components/landing/OrganizeTasksSection";
// import { Route , Routes } from "react-router-dom";
// import ContactUs from "./components/pages/ContactUs";
// import Features from "./components/pages/Features";

// export default function TeamForTasksSite() {
//   const [billingAnnual, setBillingAnnual] = useState(true);
  


// return (

//   <React.Fragment>
//   <Routes>
//     {/* LANDING PAGE */}
//     <Route
//       path="/"
//       element={
//         <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30 text-foreground">
//           <Navbar />

//           <section id="home" className="scroll-mt-24">
//             <HeroSection />
//           </section>

//           <section id="features" className="scroll-mt-24">
//             <FeaturesSection />
//           </section>

//           <section id="demo" className="scroll-mt-24">
//             <LiveDemoSection
//               // demoTeams={demoTeams}
//               // pieData={pieData}
//               // COLORS={COLORS}
//             />
//           </section>

//           <section id="pricing" className="scroll-mt-24">
//             <PricingSection
//               // billingAnnual={billingAnnual}
//               // setBillingAnnual={setBillingAnnual}
//             />
//           </section>

//           <OrganizeTasksSection />
//           <Advantage />



//           <Footer />
//         </div>
//       }
//     />

//     {/* CONTACT PAGE */}

// <Routes>
//   <Route
//     path="/contact"
//     element={
//       <div className="min-h-screen bg-white">
//         <Navbar />
//         <ContactUs />
//         <Footer />
//       </div>
//     }
//   />

//   <Route
//     path="/features"
//     element={
//       <div className="min-h-screen bg-white">
//         <Navbar />
//         <Features />
//         <Footer />
//       </div>
//     }
//   />
// </Routes>

  
//   </Routes>

//   </React.Fragment>
// );

// }


// src/App.jsx
import React, { useState , useEffect } from "react";
import { Routes, Route , useLocation } from "react-router-dom";

import Navbar from "./components/landing/Navbar";
import HeroSection from "./components/landing/HeroSection";
import FeaturesSection from "./components/landing/FeaturesSection";
import LiveDemoSection from "./components/landing/LiveDemoSection";
import PricingSection from "./components/landing/PricingSection";
import Footer from "./components/landing/Footer";
import Advantage from "./components/landing/Advantage";
import OrganizeTasksSection from "./components/landing/OrganizeTasksSection";

import ContactUs from "./components/pages/ContactUs";
import Features from "./components/pages/Features";
import WatchDemoPopup from "./components/landing/WatchDemoPopup";
import About from "./components/pages/About";
import Terms from "./components/pages/Terms";
import PrivacyPolicy from "./components/pages/PrivacyPolicy";
import NotFound from "./components/pages/NotFound";

const SITE_NAME = "IndoTask";
const PAGE_META = {
  "/": {
    title: "IndoTask – Task Management with Verification for Teams",
    description:
      "IndoTask is a task management platform that helps teams assign responsibilities, track progress and verify task completion with image proof, repeat tasks, SOP templates and daily reports.",
  },
  "/features": {
    title: `Features – ${SITE_NAME}`,
    description:
      "Task workflows, verification with image proof, repeat tasks, SOP templates, bulk tasks, user controls and daily reports in IndoTask.",
  },
  "/about": {
    title: `About – ${SITE_NAME}`,
    description:
      "IndoTask brings structured workflows, visual verification and real-time tracking to daily team operations.",
  },
  "/contactus": {
    title: `Contact – ${SITE_NAME}`,
    description: "Get in touch with the IndoTask team for support or a demo.",
  },
  "/privacy": {
    title: `Privacy Policy – ${SITE_NAME}`,
    description: "How IndoTask collects, uses and protects your information.",
  },
  "/terms": {
    title: `Terms & Conditions – ${SITE_NAME}`,
    description: "Terms and conditions for using the IndoTask platform.",
  },
};
const NOT_FOUND_META = {
  title: `Page not found – ${SITE_NAME}`,
  description: "The page you are looking for does not exist.",
};

export default function TeamForTasksSite() {
  const [billingAnnual, setBillingAnnual] = useState(true);
  const location = useLocation();

    useEffect(() => {
    window.scrollTo(0, 0);

    const path = location.pathname.replace(/\/+$/, "") || "/";
    const meta = PAGE_META[path] || NOT_FOUND_META;
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
  }, [location.pathname]);

  return (
    <Routes>
      {/* HOME / LANDING PAGE */}
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30 text-foreground">
            <Navbar />

            <HeroSection />
            <FeaturesSection />
            <LiveDemoSection />
<section id="pricing" className="scroll-mt-24">
  <PricingSection />
</section>

            <OrganizeTasksSection />
            <Advantage />

            <Footer />
          </div>
        }
      />

      {/* CONTACT PAGE */}
      <Route
        path="/contactus"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <ContactUs />
            <Footer />
          </div>
        }
      />

      {/* FEATURES PAGE */}
      <Route
        path="/features"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <Features />
            <Footer />
          </div>
        }
      />

            <Route
        path="/watchdemopopup"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <WatchDemoPopup />
            <Footer />
          </div>
        }
      />

            {/* ABOUT PAGE */}
      <Route
        path="/about"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <About />
            <Footer />
          </div>
        }
      />

      {/* TERMS PAGE */}
      <Route
        path="/terms"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <Terms />
            <Footer />
          </div>
        }
      />

            {/* privacy PAGE */}
      <Route
        path="/privacy"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <PrivacyPolicy />
            <Footer />
          </div>
        }
      />

      {/* 404 PAGE */}
      <Route
        path="*"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />
            <NotFound />
            <Footer />
          </div>
        }
      />
    </Routes>
  );
}
