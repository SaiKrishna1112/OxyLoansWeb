import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay, FaRedo, FaShieldAlt } from "react-icons/fa";
import lenderImg from "./assets/hero-lender.webp";
import borrowerImg from "./assets/hero-borrower.webp";
import platformImg from "./assets/hero-platform.webp";
import { usePreviewReducedMotion } from "./useScrollChoreography";
import "./cinematicHero.css";

const ThreeHeroScene = React.lazy(() => import("./ThreeHeroScene"));

const LINE_ONE = "SMARTER LENDING.";
const LINE_TWO = "SIMPLER BORROWING.";
const STORY_DURATION = 28; // 28-second seamless cinematic story cycle

export const STORY_CHAPTERS = [
  {
    id: "discovery",
    label: "Discovery",
    seekTime: 1.8,
    lenderChip: "Explores P2P yields",
    borrowerChip: "Explores direct loans",
    lenderDetail: "Discovers OxyLoans on mobile to lend directly to vetted borrowers.",
    borrowerDetail: "Discovers transparent P2P loans (₹10,000–₹10,00,000; 1–36 months).",
    summary: "Two people. Two financial goals. One RBI-registered NBFC-P2P platform.",
    rateCallout: "Up to 1.75%/mo · 24% p.a.*",
  },
  {
    id: "registration",
    label: "Registration",
    seekTime: 6.5,
    lenderChip: "Investor account setup",
    borrowerChip: "Starts loan request",
    lenderDetail: "Registers as an individual or eligible NRI lender and links bank details.",
    borrowerDetail: "Submits loan amount, purpose and preferred monthly EMI tenure.",
    summary: "Both onboard digitally in minutes with distinct lender and borrower workflows.",
    rateCallout: null,
  },
  {
    id: "verification",
    label: "Verification",
    seekTime: 11.2,
    lenderChip: "PAN & e-KYC verified",
    borrowerChip: "KYC & bank verified",
    lenderDetail: "Completes PAN and Aadhaar OTP e-KYC compliance checks.",
    borrowerDetail: "Uploads PAN, Aadhaar e-KYC, income proof and 6-month bank statement.",
    summary: "Identity, address and banking records are verified before marketplace access.",
    rateCallout: null,
  },
  {
    id: "assessment",
    label: "Assessment",
    seekTime: 16.0,
    lenderChip: "Reviews deals & risk",
    borrowerChip: "Eligibility check",
    lenderDetail: "Evaluates borrower credit grades & risk (up to 1.75%/mo · 24% p.a.*).",
    borrowerDetail: "Undergoes algorithmic credit bureau (CIBIL/Experian) & DTI assessment.",
    summary: "Lenders weigh risk vs. indicative returns; borrowers receive an eligibility grade.",
    rateCallout: "Up to 1.75%/mo · 24% p.a.* (12–36%)",
  },
  {
    id: "connection",
    label: "Connection",
    seekTime: 20.8,
    lenderChip: "Escrow & e-Sign match",
    borrowerChip: "Accepts & e-Signs",
    lenderDetail: "Commits funds to chosen deals and executes Aadhaar OTP e-Sign agreement.",
    borrowerDetail: "Compares offers, reviews fees/APR and signs digitally via Aadhaar OTP.",
    summary: "Both connect via ICICI Bank Trustee Escrow — OxyLoans never pools client funds.",
    rateCallout: null,
  },
  {
    id: "completion",
    label: "Completion",
    seekTime: 25.2,
    lenderChip: "Tracks repayments",
    borrowerChip: "Conditional disbursal*",
    lenderDetail: "Tracks monthly interest & principal receipts (subject to borrower repayment).",
    borrowerDetail: "Receives conditional Escrow disbursement* with automated e-NACH EMIs.",
    summary: "Subject to eligibility & agreement, funds disburse while repayments are tracked live.",
    rateCallout: "1.75%/mo · 24% p.a.* benchmark",
  },
];

export function HeroHeadline() {
  return (
    <h1 className="oxy-hero-title oxy-scene-headline" id="oxy-preview-headline">
      <span><b>{LINE_ONE}</b></span>{" "}
      <span><em>{LINE_TWO}</em></span>
    </h1>
  );
}

/**
 * Coordinates the preserved figure assets (Lender, OxyLoans Hub, Borrower) with the
 * grounded 28s Three.js WebGL storytelling scene:
 * Discovery -> Registration -> Verification -> Assessment -> Connection -> Completion
 */
export default function CinematicHeroScene({ scrollProgressRef }) {
  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const introTlRef = useRef(null);
  const storyTlRef = useRef(null);
  const introProgressRef = useRef(0);
  const storyProgressRef = useRef(0);
  const activeStageRef = useRef(0);
  const prefersReduced = usePreviewReducedMotion();

  const [inViewport, setInViewport] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof window === "undefined" || typeof window.IntersectionObserver !== "function") {
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { threshold: 0.04 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = stageRef.current;
    if (!root) return undefined;

    if (prefersReduced) {
      introProgressRef.current = 1;
      storyProgressRef.current = STORY_CHAPTERS[activeStageRef.current].seekTime / STORY_DURATION;
      return undefined;
    }

    introProgressRef.current = 0;
    storyProgressRef.current = 0;
    activeStageRef.current = 0;
    setActiveStageIdx(0);
    const introProxy = { t: 0 };
    const storyProxy = { t: 0 };

    const ctx = gsap.context(() => {
      // 1. One-shot Entrance Sequence
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      introTlRef.current = introTl;

      introTl
        .to(
          introProxy,
          {
            t: 1,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              introProgressRef.current = introProxy.t;
            },
          },
          0
        )
        .fromTo(
          ".oxy-real-platform",
          { opacity: 0, scale: 0.92, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.75 },
          0.08
        )
        .fromTo(
          ".oxy-real-lender",
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.85 },
          0.16
        )
        .fromTo(
          ".oxy-real-borrower",
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.85 },
          0.2
        )
        .fromTo(
          ".oxy-real-trust-pill",
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.68
        );

      // 2. Seamless 28-Second Two-Sided Fintech Story Timeline
      const storyTl = gsap.timeline({ repeat: -1 });
      storyTlRef.current = storyTl;

      storyTl.fromTo(
        storyProxy,
        { t: 0 },
        {
          t: 1,
          duration: STORY_DURATION,
          ease: "none",
          onUpdate: () => {
            storyProgressRef.current = storyProxy.t;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${storyProxy.t})`;
            }
            const nextIdx = Math.min(
              STORY_CHAPTERS.length - 1,
              Math.floor(storyProxy.t * STORY_CHAPTERS.length)
            );
            if (nextIdx !== activeStageRef.current) {
              activeStageRef.current = nextIdx;
              setActiveStageIdx(nextIdx);
            }
          },
        },
        0
      );

      // Chapter 1 (0 - 4.67s): Discovery — both characters engage with their phones
      storyTl
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { rotate: 0.45, y: -2, scale: 1.006, duration: 1.9, ease: "sine.inOut" },
          0.35
        )
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { rotate: 0, y: 0, scale: 1, duration: 2.1, ease: "sine.inOut" },
          2.4
        )
        .to(
          ".oxy-real-borrower .oxy-real-char-wrap",
          { rotate: -0.45, y: -2, scale: 1.006, duration: 1.9, ease: "sine.inOut" },
          0.5
        )
        .to(
          ".oxy-real-borrower .oxy-real-char-wrap",
          { rotate: 0, y: 0, scale: 1, duration: 2.1, ease: "sine.inOut" },
          2.55
        )
        .fromTo(
          ".oxy-real-phone-ring--green",
          { opacity: 0, scale: 0.45 },
          {
            keyframes: [
              { opacity: 0.72, scale: 0.85, duration: 0.45, ease: "power2.out" },
              { opacity: 0, scale: 1.5, duration: 1.05, ease: "power2.out" },
            ],
          },
          0.7
        )
        .fromTo(
          ".oxy-real-phone-ring--blue",
          { opacity: 0, scale: 0.45 },
          {
            keyframes: [
              { opacity: 0.72, scale: 0.85, duration: 0.45, ease: "power2.out" },
              { opacity: 0, scale: 1.5, duration: 1.05, ease: "power2.out" },
            ],
          },
          1.1
        );

      // Chapter 2 (4.67 - 9.33s): Registration — subtle phone interaction & screen glow
      storyTl
        .to(
          ".oxy-real-phone-glow--green",
          { opacity: 0.96, scale: 1.24, duration: 1.2, ease: "sine.inOut" },
          5.0
        )
        .to(
          ".oxy-real-phone-glow--green",
          { opacity: 0.56, scale: 1, duration: 1.8, ease: "sine.inOut" },
          7.0
        )
        .to(
          ".oxy-real-phone-glow--blue",
          { opacity: 0.96, scale: 1.24, duration: 1.2, ease: "sine.inOut" },
          5.4
        )
        .to(
          ".oxy-real-phone-glow--blue",
          { opacity: 0.56, scale: 1, duration: 1.8, ease: "sine.inOut" },
          7.3
        )
        .to(
          ".oxy-real-borrower .oxy-real-char-wrap",
          { rotate: -0.5, y: -2.2, duration: 1.8, ease: "sine.inOut" },
          5.2
        )
        .to(
          ".oxy-real-borrower .oxy-real-char-wrap",
          { rotate: 0, y: 0, duration: 2.0, ease: "sine.inOut" },
          7.2
        );

      // Chapter 3 (9.33 - 14.0s): Verification — KYC pulse & crisp hub acknowledgement
      storyTl
        .fromTo(
          ".oxy-real-phone-ring--green",
          { opacity: 0, scale: 0.45 },
          {
            keyframes: [
              { opacity: 0.76, scale: 0.88, duration: 0.45, ease: "power2.out" },
              { opacity: 0, scale: 1.55, duration: 1.05, ease: "power2.out" },
            ],
          },
          9.9
        )
        .fromTo(
          ".oxy-real-phone-ring--blue",
          { opacity: 0, scale: 0.45 },
          {
            keyframes: [
              { opacity: 0.76, scale: 0.88, duration: 0.45, ease: "power2.out" },
              { opacity: 0, scale: 1.55, duration: 1.05, ease: "power2.out" },
            ],
          },
          10.4
        )
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { rotate: 0.4, y: -1.8, duration: 1.7, ease: "sine.inOut" },
          9.8
        )
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { rotate: 0, y: 0, duration: 2.0, ease: "sine.inOut" },
          11.8
        );

      // Chapter 4 (14.0 - 18.67s): Assessment — Lender reviews terms, Borrower graded
      storyTl
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { rotate: 0.52, scale: 1.008, y: -2.2, duration: 1.8, ease: "sine.inOut" },
          14.4
        )
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { rotate: 0, scale: 1, y: 0, duration: 2.1, ease: "sine.inOut" },
          16.4
        )
        .to(
          ".oxy-real-phone-glow--green",
          { opacity: 0.98, scale: 1.25, duration: 1.3, ease: "sine.inOut" },
          14.6
        )
        .to(
          ".oxy-real-phone-glow--green",
          { opacity: 0.56, scale: 1, duration: 1.9, ease: "sine.inOut" },
          16.5
        );

      // Continuous Hub Levitation peaking smoothly during Connection (18.67-23.33s) & settling by 28s
      storyTl
        .to(
          ".oxy-real-platform-wrap",
          {
            keyframes: [
              { y: -2.0, rotateY: -0.6, duration: 7.0, ease: "sine.inOut" },
              { y: -3.2, rotateY: 0.9, duration: 7.0, ease: "sine.inOut" },
              { y: -6.0, rotateY: 1.8, duration: 5.5, ease: "sine.inOut" },
              { y: -2.5, rotateY: 0.6, duration: 4.5, ease: "sine.inOut" },
              { y: 0, rotateY: 0, duration: 4.0, ease: "sine.inOut" },
            ],
          },
          0
        )
        .to(
          ".oxy-real-hub-shadow",
          {
            keyframes: [
              { scaleX: 0.95, opacity: 0.6, duration: 7.0, ease: "sine.inOut" },
              { scaleX: 0.93, opacity: 0.56, duration: 7.0, ease: "sine.inOut" },
              { scaleX: 0.86, opacity: 0.42, duration: 5.5, ease: "sine.inOut" },
              { scaleX: 0.94, opacity: 0.58, duration: 4.5, ease: "sine.inOut" },
              { scaleX: 1, opacity: 0.68, duration: 4.0, ease: "sine.inOut" },
            ],
          },
          0
        )
        // Chapter 5 (18.67 - 23.33s): Connection — Hub glows golden/emerald, both characters orient inward
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { x: 4, rotate: 0.45, scale: 1.01, duration: 1.8, ease: "sine.inOut" },
          19.0
        )
        .to(
          ".oxy-real-lender .oxy-real-char-wrap",
          { x: 0, rotate: 0, scale: 1, duration: 2.2, ease: "sine.inOut" },
          21.1
        )
        .to(
          ".oxy-real-borrower .oxy-real-char-wrap",
          { x: -4, rotate: -0.45, scale: 1.01, duration: 1.8, ease: "sine.inOut" },
          19.0
        )
        .to(
          ".oxy-real-borrower .oxy-real-char-wrap",
          { x: 0, rotate: 0, scale: 1, duration: 2.2, ease: "sine.inOut" },
          21.1
        )
        .to(
          ".oxy-real-platform-aura",
          { opacity: 1, scale: 1.14, duration: 1.8, ease: "sine.inOut" },
          19.0
        )
        .to(
          ".oxy-real-platform-aura",
          { opacity: 0.58, scale: 1, duration: 3.4, ease: "sine.inOut" },
          22.8
        )
        .to(
          ".oxy-real-platform-rim",
          { opacity: 0.88, duration: 1.5, ease: "sine.inOut" },
          19.1
        )
        .to(
          ".oxy-real-platform-rim",
          { opacity: 0.24, duration: 3.0, ease: "sine.inOut" },
          22.8
        )
        .fromTo(
          ".oxy-real-platform-gleam",
          { xPercent: -120, opacity: 0 },
          { xPercent: 320, opacity: 0.82, duration: 1.65, ease: "power2.inOut" },
          19.6
        )
        // Chapter 6 (23.33 - 28.0s): Completion — conditional disbursement + repayment tracking settle
        .to(
          ".oxy-real-phone-glow--blue",
          { opacity: 1, scale: 1.26, duration: 1.2, ease: "sine.inOut" },
          23.6
        )
        .to(
          ".oxy-real-phone-glow--blue",
          { opacity: 0.56, scale: 1, duration: 2.4, ease: "sine.inOut" },
          25.2
        )
        .to(
          ".oxy-real-phone-glow--green",
          { opacity: 1, scale: 1.26, duration: 1.2, ease: "sine.inOut" },
          24.2
        )
        .to(
          ".oxy-real-phone-glow--green",
          { opacity: 0.56, scale: 1, duration: 2.1, ease: "sine.inOut" },
          25.6
        )
        .fromTo(
          ".oxy-real-phone-ring--blue",
          { opacity: 0, scale: 0.45 },
          {
            keyframes: [
              { opacity: 0.78, scale: 0.86, duration: 0.45, ease: "power2.out" },
              { opacity: 0, scale: 1.6, duration: 1.1, ease: "power2.out" },
            ],
          },
          23.9
        )
        .fromTo(
          ".oxy-real-phone-ring--green",
          { opacity: 0, scale: 0.45 },
          {
            keyframes: [
              { opacity: 0.78, scale: 0.86, duration: 0.45, ease: "power2.out" },
              { opacity: 0, scale: 1.6, duration: 1.1, ease: "power2.out" },
            ],
          },
          24.5
        );
    }, root);

    return () => {
      ctx.revert();
      introTlRef.current = null;
      storyTlRef.current = null;
    };
  }, [prefersReduced]);

  const shouldPausePlayback = !inViewport || userPaused;
  useEffect(() => {
    introTlRef.current?.paused(shouldPausePlayback);
    storyTlRef.current?.paused(shouldPausePlayback);
  }, [shouldPausePlayback, prefersReduced]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced || typeof window === "undefined") return undefined;
    const fineMq = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
    if (!fineMq.matches) return undefined;

    const platformWrap = el.querySelector(".oxy-real-platform-wrap");
    if (!platformWrap) return undefined;

    const xTo = gsap.quickTo(platformWrap, "x", { duration: 0.55, ease: "power3.out" });
    const onMove = (e) => {
      if (!fineMq.matches) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      xTo(nx * 6);
    };
    const onLeave = () => xTo(0);

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReduced]);

  const handleChapterSelect = (chapterIndex) => {
    const chapter = STORY_CHAPTERS[chapterIndex];
    if (!chapter) return;

    introTlRef.current?.progress(1);
    if (!prefersReduced) {
      storyTlRef.current?.seek(chapter.seekTime);
    }
    const ratio = chapter.seekTime / STORY_DURATION;
    storyProgressRef.current = ratio;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    }
    activeStageRef.current = chapterIndex;
    setActiveStageIdx(chapterIndex);
    setUserPaused(true);
  };

  const handlePlayPause = () => {
    if (prefersReduced) return;
    setUserPaused((prev) => !prev);
  };

  const handleReplay = () => {
    introTlRef.current?.progress(1);
    if (!prefersReduced) {
      storyTlRef.current?.seek(0);
    }
    storyProgressRef.current = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
    activeStageRef.current = 0;
    setActiveStageIdx(0);
    setUserPaused(false);
  };

  const currentChapter = STORY_CHAPTERS[activeStageIdx] || STORY_CHAPTERS[0];

  return (
    <div
      ref={stageRef}
      className="oxy-cine3d-stage"
      data-paused={shouldPausePlayback || prefersReduced ? "true" : "false"}
      role="region"
      aria-label="OxyLoans interactive 3D story showing how lenders and borrowers connect"
    >
      <div className="oxy-hero-scene-frame">
        <span className="oxy-real-stage-ground" aria-hidden="true" />

        {!prefersReduced && (
          <React.Suspense fallback={null}>
            <ThreeHeroScene
              scrollProgressRef={scrollProgressRef}
              introProgressRef={introProgressRef}
              storyProgressRef={storyProgressRef}
              isPaused={shouldPausePlayback}
              activeStage={activeStageIdx}
              reducedMotion={prefersReduced}
            />
          </React.Suspense>
        )}

        <div className="oxy-real-cast">
          <div className="oxy-real-actor oxy-real-lender">
            <div className="oxy-real-char-wrap">
              <img
                src={lenderImg}
                alt="Professional Indian male lender holding a smartphone"
                className="oxy-real-char-img"
                width="846"
                height="1121"
                decoding="async"
              />
              <span className="oxy-real-phone-glow oxy-real-phone-glow--green" aria-hidden="true" />
              <span className="oxy-real-phone-ring oxy-real-phone-ring--green" aria-hidden="true" />
            </div>
            <span className="oxy-real-floor-shadow" aria-hidden="true" />
            <div className="oxy-journey-chip oxy-journey-chip--lender">
              <div className="oxy-chip-headline">
                <span className="oxy-lender-bars" aria-hidden="true">
                  <i /><i /><i /><i />
                </span>
                <strong>{currentChapter.lenderChip}</strong>
              </div>
              <span>Lender · Up to 1.75%/mo*</span>
            </div>
          </div>

          <div className="oxy-real-platform">
            <div className="oxy-real-platform-wrap">
              <span className="oxy-real-platform-aura" aria-hidden="true" />
              <span className="oxy-real-platform-rim" aria-hidden="true" />
              <img
                src={platformImg}
                alt="OxyLoans P2P lending platform hub"
                className="oxy-real-platform-img"
                width="855"
                height="830"
                fetchpriority="high"
                decoding="async"
              />
              <span className="oxy-real-platform-gleam" aria-hidden="true" />
            </div>
            <span className="oxy-real-hub-shadow" aria-hidden="true" />

            <div className="oxy-real-trust-pill">
              <FaShieldAlt className="oxy-real-trust-icon" aria-hidden="true" />
              <span>RBI-Registered NBFC-P2P</span>
            </div>
          </div>

          <div className="oxy-real-actor oxy-real-borrower">
            <div className="oxy-real-char-wrap">
              <img
                src={borrowerImg}
                alt="Young Indian female entrepreneur holding a loan application smartphone"
                className="oxy-real-char-img"
                width="699"
                height="1107"
                decoding="async"
              />
              <span className="oxy-real-phone-glow oxy-real-phone-glow--blue" aria-hidden="true" />
              <span className="oxy-real-phone-ring oxy-real-phone-ring--blue" aria-hidden="true" />
            </div>
            <span className="oxy-real-floor-shadow" aria-hidden="true" />
            <div className="oxy-journey-chip oxy-journey-chip--borrower">
              <strong>{currentChapter.borrowerChip}</strong>
              <span className="oxy-borrower-track" aria-hidden="true">
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <i key={chapter.id} className={idx <= activeStageIdx ? "is-lit" : undefined} />
                ))}
              </span>
              <span>Subject to eligibility</span>
            </div>
          </div>
        </div>
      </div>

      <div className="oxy-story-footer">
        <div className="oxy-chapter-brief" aria-label="Current story chapter">
          {!prefersReduced && (
            <span className="oxy-story-progress-track" aria-hidden="true">
              <span ref={progressBarRef} className="oxy-story-progress-fill" />
            </span>
          )}
          <div className="oxy-chapter-brief-head">
            <div className="oxy-chapter-meta">
              <span className="oxy-chapter-kicker">
                Chapter {activeStageIdx + 1} of {STORY_CHAPTERS.length} · {currentChapter.label}
              </span>
              {currentChapter.rateCallout && (
                <span className="oxy-chapter-rate-pill">{currentChapter.rateCallout}</span>
              )}
            </div>
            <div className="oxy-story-controls">
              <button
                type="button"
                className="oxy-story-ctrl-btn oxy-story-ctrl-icon"
                onClick={() =>
                  handleChapterSelect(
                    (activeStageIdx - 1 + STORY_CHAPTERS.length) % STORY_CHAPTERS.length
                  )
                }
                aria-label="Previous chapter"
                title="Previous chapter"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
              {!prefersReduced && (
                <button
                  type="button"
                  className="oxy-story-ctrl-btn"
                  onClick={handlePlayPause}
                  aria-label={userPaused ? "Play story animation" : "Pause story animation"}
                >
                  {userPaused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
                  <span>{userPaused ? "Play" : "Pause"}</span>
                </button>
              )}
              <button
                type="button"
                className="oxy-story-ctrl-btn oxy-story-ctrl-icon"
                onClick={() =>
                  handleChapterSelect((activeStageIdx + 1) % STORY_CHAPTERS.length)
                }
                aria-label="Next chapter"
                title="Next chapter"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
              <button
                type="button"
                className="oxy-story-ctrl-btn"
                onClick={handleReplay}
                aria-label="Replay story from Chapter 1"
              >
                <FaRedo aria-hidden="true" />
                <span>Replay</span>
              </button>
            </div>
          </div>
          <p className="oxy-chapter-summary">{currentChapter.summary}</p>
          <div className="oxy-chapter-sides">
            <p className="is-lender">
              <strong>Lender:</strong> {currentChapter.lenderDetail}
            </p>
            <p className="is-borrower">
              <strong>Borrower:</strong> {currentChapter.borrowerDetail}
            </p>
          </div>
        </div>

        <p className="oxy-stage-disclaimers">
          *Indicative gross simple interest on principal across 12%–36% p.a. deals (1.5% + GST lender transaction fee applies). Lenders bear borrower default risk; returns and loan approval/disbursement are not guaranteed.
        </p>
      </div>
    </div>
  );
}
