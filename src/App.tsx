import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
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
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smooth Lenis navigation for in-page #anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const destination = document.querySelector<HTMLElement>(href);
      if (!destination) return;

      e.preventDefault();
      lenis.start();
      lenis.scrollTo(destination, {
        offset: href === "#home" ? 0 : -64,
        duration: 1.1,
      });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while intro loader or mobile menu overlay is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (showLoader || open) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [showLoader, open]);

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
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      {showLoader && (
        <ThreeLoader
          onRevealStart={handleRevealStart}
          onComplete={handleLoaderComplete}
        />
      )}

      <div ref={headerWrapRef}>
        <Header setOpen={() => setOpen(true)} />
      </div>

      <main ref={mainRef}>
        <Home />
        <AboutContainer />
        <SkillContainer />
        <Projects />
        <ContactContainer />
      </main>

      <Footer />

      <AnimatePresence>
        {open && <SideBarContainer setOpen={() => setOpen(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default App;
