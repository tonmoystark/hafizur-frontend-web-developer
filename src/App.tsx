import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutContainer from "./components/about/AboutContainer";
import ContactContainer from "./components/Contact/ContactContainer";
import Header from "./components/header/Header";
import Home from "./components/Home/Home";
import Projects from "./components/projects/Projects";
import SideBarContainer from "./components/sidebar/SideBarContainer";
import Footer from "./components/footer/Footer";
import SkillContainer from "./components/skills/SkillContainer";
import { ThreeLoader } from "./components/ui/ThreeLoader";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [showLoader, setShowLoader] = useState<boolean>(true);
  const [revealStarted, setRevealStarted] = useState<boolean>(false);

  const mainRef = useRef<HTMLElement | null>(null);
  const headerWrapRef = useRef<HTMLDivElement | null>(null);

  // Set subtle recessed starting state before shutters peel open
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    if (mainRef.current) {
      gsap.set(mainRef.current, { y: 36, opacity: 0 });
    }
    if (headerWrapRef.current) {
      gsap.set(headerWrapRef.current, { y: -20, opacity: 0 });
    }
  }, []);

  // Synchronized arrival choreography as the 5 shutters peel upward
  useEffect(() => {
    if (!revealStarted) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (mainRef.current) gsap.set(mainRef.current, { clearProps: "all" });
      if (headerWrapRef.current)
        gsap.set(headerWrapRef.current, { clearProps: "all" });
      ScrollTrigger.refresh();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });

    if (mainRef.current) {
      tl.to(
        mainRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.18
      );
    }

    if (headerWrapRef.current) {
      tl.to(
        headerWrapRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.34
      );
    }

    return () => {
      tl.kill();
    };
  }, [revealStarted]);

  const handleRevealStart = useCallback(() => {
    setRevealStarted(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  return (
    <div className="min-h-screen scroll-smooth bg-[var(--bg)] text-[var(--ink)]">
      {showLoader && (
        <ThreeLoader
          onRevealStart={handleRevealStart}
          onComplete={handleLoaderComplete}
        />
      )}
      {!open && (
        <div ref={headerWrapRef}>
          <Header setOpen={() => setOpen(true)} />
        </div>
      )}
      {!open && (
        <main ref={mainRef}>
          <Home />
          <AboutContainer />
          <SkillContainer />
          <Projects />
          <ContactContainer />
        </main>
      )}
      {!open && <Footer />}
      {open && <SideBarContainer setOpen={() => setOpen(false)} />}
    </div>
  );
};

export default App;
