import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger across LandingPreview.
 * - Syncs Lenis RAF directly onto gsap.ticker for zero scroll jitter.
 * - Updates the progress MotionValue + ThreeHeroScene scroll depth ref without React re-renders.
 * - Keeps above/near-fold metrics visible and reveals downstream sections smoothly on scroll.
 */
export default function useGsapLenisScroll({
  pageRef,
  reducedMotion,
  modalOpen,
  scrollProgress,
  threeScrollRef,
  onScrolledChange,
}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (modalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [modalOpen]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || typeof window === "undefined") return undefined;

    if (reducedMotion) {
      const handleReducedScroll = () => {
        const y = window.scrollY;
        onScrolledChange?.(y > 400);
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (total > 0) scrollProgress.set(y / total);
      };
      window.addEventListener("scroll", handleReducedScroll, { passive: true });
      handleReducedScroll();
      return () => window.removeEventListener("scroll", handleReducedScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = ({ scroll, limit }) => {
      ScrollTrigger.update();
      onScrolledChange?.(scroll > 400);
      if (limit > 0) {
        scrollProgress.set(scroll / limit);
      }
    };
    lenis.on("scroll", handleLenisScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Hero section scroll-scrubbed depth + Three.js 3D camera progress
      const hero = root.querySelector(".oxy-hero-section");
      if (hero) {
        ScrollTrigger.create({
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
          onUpdate: (self) => {
            if (threeScrollRef) {
              threeScrollRef.current = self.progress;
            }
          },
        });

        gsap.to(".oxy-hero-left", {
          y: -32,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        const stage = hero.querySelector(".oxy-cine3d-stage, .oxy-film-lab-mount");
        if (stage) gsap.to(stage, {
          y: -20,
          scale: 0.97,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Metrics band sits right at the bottom of initial 900px viewport: keep visible!
      const metricCols = root.querySelectorAll(".oxy-metrics-grid .oxy-metric-col");
      if (metricCols.length) {
        gsap.fromTo(
          metricCols,
          { y: 12 },
          {
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      // Gateway SVG illustrations subtle scroll-linked float
      gsap.utils.toArray(".oxy-audience-art").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 8 },
          {
            y: -8,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // Downstream section reveals (start at subtle y + opacity 0.25 so never blank/invisible)
      const revealGroups = [
        { selector: ".oxy-gateways-grid .oxy-gateway-card", trigger: ".oxy-gateways-section", stagger: 0.1 },
        { selector: ".oxy-smart-move-grid", trigger: ".oxy-smart-move-section", stagger: 0 },
        { selector: ".oxy-process-preview-cell", trigger: ".oxy-process-preview", stagger: 0.05 },
        { selector: ".oxy-quick-grid .oxy-quick-card", trigger: ".oxy-quick-loans-section", stagger: 0.1 },
        { selector: ".oxy-faq-grid .oxy-faq-box", trigger: ".oxy-knowledge-section", stagger: 0.1 },
        { selector: ".oxy-leadership-grid > *", trigger: ".oxy-leadership-section", stagger: 0.1 },
        { selector: ".oxy-testimonials-grid .oxy-quote-card", trigger: ".oxy-testimonials-section", stagger: 0.08 },
        { selector: ".oxy-newsletter-bar", trigger: ".oxy-newsletter-section", stagger: 0 },
      ];

      revealGroups.forEach(({ selector, trigger, stagger }) => {
        const targets = root.querySelectorAll(selector);
        const triggerEl = root.querySelector(trigger);
        if (!targets.length || !triggerEl) return;

        gsap.fromTo(
          targets,
          { y: 20, opacity: 0.28 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: triggerEl,
              start: "top 95%",
              once: true,
            },
          }
        );
      });
    }, root);

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      lenis.off("scroll", handleLenisScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [pageRef, reducedMotion, scrollProgress, threeScrollRef, onScrolledChange]);

  const scrollToTop = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis && !reducedMotion) {
      lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [reducedMotion]);

  return { scrollToTop };
}
