import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPause,
  FaPlay,
  FaPlus,
  FaRedo,
  FaShieldAlt,
  FaUserCheck,
  FaUsers,
  FaYoutube,
} from "react-icons/fa";
import PublicDisclaimer from "../../Footer/PublicDisclaimer";
import PreviewFloatingHeader from "../LandingPreview/PreviewFloatingHeader";
import PreviewAudienceIllustration from "../LandingPreview/PreviewAudienceIllustration";
import PreviewLendingProcess from "../LandingPreview/PreviewLendingProcess";
import PreviewStories from "../LandingPreview/PreviewStories";
import { usePreviewReducedMotion } from "../LandingPreview/useScrollChoreography";
import { previewV3Home, publicPreviewHref } from "../LandingPreview/publicPreviewPaths";
import oxyLogoWhite from "../../../assets/img/landing/oxylogodashboard_white.png";
import ceoPhoto from "../LandingPreview/media/founder.webp";
import lenderImg from "../LandingPreview/assets/hero-lender.webp";
import borrowerImg from "../LandingPreview/assets/hero-borrower.webp";
import platformImg from "../LandingPreview/assets/hero-platform.webp";
import charactersVideo from "../../../assets/Fintech_characters_holding_glowi…_d3f2ccec_1080p.mp4";
import transferVideo from "../../../assets/Investor_and_entrepreneur_transf…_22ee86e1_1080p.mp4";
import "../LandingPreview/LandingPreview.css";
import "../LandingPreview/LandingPreviewCinema.css";
import "./LandingPreviewV3.css";

const formatINR = (value) =>
  `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(value))}`;

const STORY_BEATS = [
  {
    id: "goals",
    shortLabel: "1. Two Goals",
    kicker: "Meet Aarav & Diya",
    caption:
      "Aarav has idle savings ready to put to work. Diya needs transparent funding — both 18+ KYC verified.",
    clip: "characters",
    badgeLeft: "Aarav · Saver (18+ KYC)",
    badgeRight: "Diya · Borrower (18+ KYC)",
  },
  {
    id: "kyc",
    shortLabel: "2. Quick KYC",
    kicker: "5-Minute Digital Check",
    caption:
      "Both verify PAN, Aadhaar e-KYC, and bank details online so OxyLoans can run an objective credit check.",
    clip: "characters",
    badgeLeft: "PAN & Aadhaar Verified",
    badgeRight: "Income & Bank Checked",
  },
  {
    id: "escrow",
    shortLabel: "3. Glass Escrow",
    kicker: "Glass Safebox Flow",
    caption:
      "OxyLoans never pools user cash. Every rupee flows strictly through ICICI Bank Trustee Escrow.",
    clip: "transfer",
    badgeLeft: "Escrow Account Active",
    badgeRight: "Zero Direct Cash Hold",
  },
  {
    id: "terms",
    shortLabel: "4. Pick Comfort",
    kicker: "Rates & Risk Upfront",
    caption:
      "Compare up to 1.75%/mo deals (24% p.a.* benchmark; 12%–36% range). Returns are not guaranteed.",
    clip: "transfer",
    badgeLeft: "Up to 1.75%/mo* Benchmark",
    badgeRight: "1.5%+GST / 4%+GST* Fees",
  },
  {
    id: "track",
    shortLabel: "5. Live Track",
    kicker: "e-Sign & Repayments",
    caption:
      "Both sign digitally via Aadhaar OTP. Conditional loan disburses; EMIs track live every month.",
    clip: "transfer",
    badgeLeft: "Aadhaar OTP e-Signed",
    badgeRight: "Monthly EMI Tracking",
  },
];

const CINEMA_SCENES = [
  { id: "story", label: "1. Story Video" },
  { id: "scale", label: "2. Scale & Paths" },
  { id: "sandbox", label: "3. Live Calculator" },
  { id: "process", label: "4. Hex Process" },
  { id: "voices", label: "5. FAQs & Trust" },
  { id: "footer", label: "6. Next Step" },
];

const smartMoveSteps = [
  {
    id: "request",
    title: "1. Loan Request & KYC",
    summary:
      "Borrowers complete identity and bank checks before listing a request; lenders verify KYC and risk preferences.",
  },
  {
    id: "terms",
    title: "2. Review Terms & Risk",
    summary:
      "Weigh proposed rates (12%–36% p.a. simple interest; up to 1.75%/mo monthly deals) and default risk before funding.",
  },
  {
    id: "escrow",
    title: "3. Aadhaar e-Sign & Escrow",
    summary:
      "Matched parties e-Sign via Aadhaar OTP and settle strictly through ICICI Bank Trustee Escrow.",
  },
];

const lenderFaqs = [
  {
    question: "What is peer-to-peer lending?",
    answer:
      "Individual lenders fund loans to borrowers. OxyLoans facilitates the process. The lender decides whether to participate and bears the risk of a borrower missing payments.",
  },
  {
    question: "How does lending on OxyLoans work?",
    answer:
      "Register and complete verification. Review the borrower’s information, interest rate and repayment schedule before deciding whether to lend. You can track payments received in your account.",
  },
  {
    question: "What are the key risks in P2P lending?",
    answer:
      "A borrower may pay late or default. Lenders can lose principal and interest. Escrow handles the flow of funds and does not protect lenders against missed payments.",
  },
];

const borrowerFaqs = [
  {
    question: "What should I compare before accepting an offer?",
    answer:
      "Check the amount you will receive, applicable charges, total repayment and instalment dates. The EMI calculator can help you explore the schedule.",
  },
  {
    question: "How can I apply for a loan?",
    answer:
      "Register as a borrower, complete the identity and bank checks, and submit your funding request with the income documents requested.",
  },
  {
    question: "How long does it take to get a loan?",
    answer:
      "Timing depends on verification, lender participation and completion of the loan agreement. Submitting a request does not guarantee funding.",
  },
];

const disclosureDetails = {
  fairpractices: {
    title: "Fair Practices Code",
    subtitle: "Ethical Standards, Non-Coercive Recovery, and Borrower Respect",
    content: (
      <>
        <p>
          <strong>Clear Loan Terms:</strong> Loan contracts are generated digitally via Aadhaar OTP
          e-Sign, explicitly disclosing loan amount, tenure, APR, EMI schedule, and charges.
        </p>
        <p>
          <strong>Dignified Recovery:</strong> OxyLoans strictly abides by the Reserve Bank of India
          Fair Practices Code. No harassment, abusive language, or unannounced personal visits.
        </p>
        <p>
          <strong>Data Confidentiality:</strong> All user financial records are encrypted with 256-bit
          SSL protocols in full compliance with the Information Technology Act.
        </p>
      </>
    ),
  },
};

function CineDialog({ label, onDismiss, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="oxy-cine-dialog"
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        ) {
          onDismiss();
        }
      }}
    >
      {children}
    </dialog>
  );
}

export default function LandingPreviewV3() {
  const location = useLocation();
  const hookReducedMotion = usePreviewReducedMotion();
  const [mediaReducedMotion, setMediaReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const reduceMotion = hookReducedMotion || mediaReducedMotion;

  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );

  const [activeScene, setActiveScene] = useState(0);
  const [autoTour, setAutoTour] = useState(false);

  // Scene 1 Storybook Theater state
  const [beatIdx, setBeatIdx] = useState(0);
  const [storyPlaying, setStoryPlaying] = useState(() => !reduceMotion);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef(null);

  // Interactive Sandbox state (Scene 3)
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [simMode, setSimMode] = useState("lender");
  const [principal, setPrincipal] = useState(100000);
  const [tenureMonths, setTenureMonths] = useState(12);

  // Scene 5 Voices tab + FAQ state
  const [voicesTab, setVoicesTab] = useState("faq");
  const [openLenderFaq, setOpenLenderFaq] = useState(0);
  const [openBorrowerFaq, setOpenBorrowerFaq] = useState(0);

  // Modals
  const [ceoModalOpen, setCeoModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [disclosure, setDisclosure] = useState(null);

  const topBarRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setMediaReducedMotion(mqReduce.matches);
      setIsDesktopViewport(mqDesktop.matches);
      if (mqReduce.matches) {
        setStoryPlaying(false);
        setAutoTour(false);
      }
    };
    sync();
    mqReduce.addEventListener?.("change", sync);
    mqDesktop.addEventListener?.("change", sync);
    return () => {
      mqReduce.removeEventListener?.("change", sync);
      mqDesktop.removeEventListener?.("change", sync);
    };
  }, []);

  useEffect(() => {
    if (location.hash === "#fair-practices-code") {
      setDisclosure(disclosureDetails.fairpractices);
    }
  }, [location.hash]);

  // Invisible-Scroll scene mapping on desktop
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight || 900;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        const totalRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        if (topBarRef.current) {
          topBarRef.current.style.transform = `scaleX(${totalRatio})`;
        }
        if (isDesktopViewport && !reduceMotion) {
          const scene = Math.min(
            CINEMA_SCENES.length - 1,
            Math.max(0, Math.round(window.scrollY / vh))
          );
          setActiveScene(scene);
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isDesktopViewport, reduceMotion]);

  // Hands-free Auto-Watch Tour across whole cinema track
  useEffect(() => {
    if (!autoTour || reduceMotion || !isDesktopViewport) return undefined;

    let rafId = 0;
    let lastTs = performance.now();
    const stopTour = () => setAutoTour(false);

    window.addEventListener("wheel", stopTour, { passive: true, once: true });
    window.addEventListener("touchstart", stopTour, { passive: true, once: true });
    window.addEventListener("keydown", stopTour, { once: true });

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, (CINEMA_SCENES.length - 1) * vh);
      const speedPxPerSec = maxScroll / 38;
      const nextY = window.scrollY + speedPxPerSec * dt;
      if (nextY >= maxScroll) {
        window.scrollTo({ top: maxScroll, behavior: "instant" });
        setAutoTour(false);
        return;
      }
      window.scrollTo({ top: nextY, behavior: "instant" });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopTour);
      window.removeEventListener("touchstart", stopTour);
      window.removeEventListener("keydown", stopTour);
    };
  }, [autoTour, reduceMotion, isDesktopViewport]);

  // 5-beat animated story timer (4.5s per beat)
  useEffect(() => {
    if (!storyPlaying || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setBeatIdx((prev) => (prev + 1) % STORY_BEATS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [storyPlaying, reduceMotion]);

  // Sync HTML5 video play/pause cleanly
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (storyPlaying && !reduceMotion) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [storyPlaying, beatIdx, reduceMotion]);

  const jumpToScene = (idx) => {
    setAutoTour(false);
    setActiveScene(idx);
    if (isDesktopViewport && !reduceMotion) {
      const targetY = idx * (window.innerHeight || 900);
      window.scrollTo({ top: targetY, behavior: "smooth" });
    } else {
      document
        .getElementById(`oxy-cine-scene-${idx}`)
        ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const currentBeat = STORY_BEATS[beatIdx];
  const activeVideoSrc = currentBeat.clip === "characters" ? charactersVideo : transferVideo;

  // Verified calculator formulas
  const monthlyGrossInterest = principal * 0.0175;
  const indicativeAnnualGross = principal * 0.24;
  const lenderPlatformFee = principal * 0.015;
  const r = 18 / 1200;
  const factor = Math.pow(1 + r, tenureMonths);
  const monthlyEmi = (principal * r * factor) / (factor - 1);
  const totalBorrowerRepayment = monthlyEmi * tenureMonths;
  const borrowerProcessingFee = principal * 0.04;

  const sceneClass = (idx) => {
    if (!isDesktopViewport || reduceMotion) return "oxy-cine-scene is-active";
    if (idx === activeScene) return "oxy-cine-scene is-active";
    if (idx < activeScene) return "oxy-cine-scene is-before";
    return "oxy-cine-scene";
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="oxy-cine-root"
        data-cinema-mode={isDesktopViewport && !reduceMotion ? "pinned" : "stacked"}
      >
        <div className="oxy-preview-root oxy-preview-chrome oxy-cine-chrome">
          <a className="oxy-cine-skip" href="#oxy-cine-main">
            Skip to story
          </a>
          <PreviewFloatingHeader homePath={previewV3Home} />
        </div>

        <div ref={topBarRef} className="oxy-cine-top-bar" style={{ transform: "scaleX(0)" }} />

        <main id="oxy-cine-main" tabIndex={-1}>
          <div className="oxy-cine-track">
            {/* Scroll anchors for smooth navigation without scroll-jacking */}
            <div className="oxy-cine-anchors" aria-hidden="true">
              {CINEMA_SCENES.map((scene, idx) => (
                <div
                  key={scene.id}
                  className="oxy-cine-anchor"
                  style={{ top: `${idx * 100}vh` }}
                />
              ))}
            </div>

            <div className="oxy-cine-viewport">
              <div className="oxy-cine-ambient-grid" aria-hidden="true" />

              {/* ================================================================
                  SCENE 1: MOVING ANIMATED STORYBOOK VIDEO (16-21 CLARITY)
                  ================================================================ */}
              <section
                id="oxy-cine-scene-0"
                className={sceneClass(0)}
                aria-labelledby="oxy-cine-hero-title"
              >
                <div className="oxy-cine-inner">
                  <div className="oxy-cine-hero-grid">
                    <div>
                      <span className="oxy-cine-pill">
                        <span className="oxy-cine-pulse" aria-hidden="true" />
                        Interactive Story Film · 7,000+ Cr P2P Platform
                      </span>

                      <h1 id="oxy-cine-hero-title" className="oxy-cine-h1">
                        SMARTER LENDING.
                        <em>SIMPLER BORROWING.</em>
                      </h1>

                      <p className="oxy-cine-lead">
                        Watch how money flows safely between two real people: one shares idle savings,
                        one funds a real goal — verified digitally and moved via ICICI Trustee Escrow.
                      </p>

                      <div className="oxy-cine-cta-row">
                        <Link className="oxy-cine-btn oxy-cine-btn--lime" to={publicPreviewHref("/lender")}>
                          Explore Lending <FaArrowRight aria-hidden="true" />
                        </Link>
                        <Link className="oxy-cine-btn" to={publicPreviewHref("/borrower")}>
                          Explore Borrowing <FaArrowRight aria-hidden="true" />
                        </Link>
                        {isDesktopViewport && !reduceMotion && (
                          <button
                            type="button"
                            className="oxy-cine-btn"
                            onClick={() => {
                              setAutoTour(true);
                              if (activeScene === CINEMA_SCENES.length - 1) {
                                window.scrollTo({ top: 0, behavior: "instant" });
                              }
                            }}
                          >
                            <FaPlay aria-hidden="true" /> Watch Whole Site Movie
                          </button>
                        )}
                      </div>

                      <div className="oxy-cine-age-note">
                        <FaShieldAlt aria-hidden="true" style={{ color: "var(--cine-lime)", flexShrink: 0 }} />
                        <span>
                          Simple enough for ages 16–21 to grasp in seconds ·{" "}
                          <strong>18+ verified KYC required</strong> under RBI NBFC-P2P rules.
                        </span>
                      </div>

                      <div className="oxy-cine-disclosure-row">
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/transparency")}>
                          Transparency <FaArrowRight aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          id="fair-practices-code"
                          className="oxy-cine-mini-link"
                          onClick={() => setDisclosure(disclosureDetails.fairpractices)}
                        >
                          Fair Practices Code <FaExternalLinkAlt aria-hidden="true" />
                        </button>
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/rbi-directions")}>
                          RBI Directions <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {/* Playable Storybook Animated Video Theater */}
                    <div
                      className="oxy-cine-theater"
                      role="region"
                      aria-label="Animated story explaining how OxyLoans works"
                    >
                      <div className="oxy-cine-screen">
                        <video
                          ref={videoRef}
                          key={activeVideoSrc}
                          className="oxy-cine-video"
                          src={activeVideoSrc}
                          poster={platformImg}
                          muted
                          loop
                          playsInline
                          autoPlay={!reduceMotion}
                          onLoadedData={() => setVideoReady(true)}
                        />

                        {/* Always-ready visual cast + coin bridge overlay */}
                        <div className={`oxy-cine-poster-stage ${videoReady ? "has-video" : ""}`}>
                          {!videoReady && (
                            <img
                              src={lenderImg}
                              alt="Lender character with smartphone"
                              className="oxy-cine-cast-img"
                            />
                          )}
                          <div className="oxy-cine-hub-badge" style={!videoReady ? undefined : { gridColumn: "2" }}>
                            {!videoReady && <img src={platformImg} alt="OxyLoans Escrow Hub" />}
                            <svg className="oxy-cine-flow-svg" viewBox="0 0 120 36" aria-hidden="true">
                              <path
                                d="M8 18 Q60 2 112 18"
                                fill="none"
                                stroke="#c8f979"
                                strokeWidth="2.5"
                                strokeDasharray="4 4"
                              />
                              <circle className="oxy-cine-flow-dot" cx="60" cy="10" r="5" fill="#f6c95b" />
                            </svg>
                          </div>
                          {!videoReady && (
                            <img
                              src={borrowerImg}
                              alt="Borrower character with mobile application"
                              className="oxy-cine-cast-img"
                            />
                          )}
                        </div>

                        <div className="oxy-cine-caption-bar" aria-live="polite">
                          <strong>{currentBeat.kicker}</strong>
                          <span>{currentBeat.caption}</span>
                        </div>
                      </div>

                      <div className="oxy-cine-beats" role="tablist" aria-label="Story beats">
                        {STORY_BEATS.map((beat, idx) => (
                          <button
                            key={beat.id}
                            type="button"
                            role="tab"
                            aria-selected={beatIdx === idx}
                            className={`oxy-cine-beat-btn ${beatIdx === idx ? "is-active" : ""}`}
                            onClick={() => {
                              setBeatIdx(idx);
                              setStoryPlaying(false);
                            }}
                          >
                            {beat.shortLabel}
                          </button>
                        ))}
                      </div>

                      <div className="oxy-cine-theater-ctrl">
                        <div className="oxy-cine-ctrl-group">
                          <button
                            type="button"
                            className="oxy-cine-ctrl-btn"
                            aria-label="Previous story beat"
                            onClick={() => {
                              setStoryPlaying(false);
                              setBeatIdx((p) => (p - 1 + STORY_BEATS.length) % STORY_BEATS.length);
                            }}
                          >
                            <FaChevronLeft aria-hidden="true" />
                          </button>
                          {!reduceMotion && (
                            <button
                              type="button"
                              className={`oxy-cine-ctrl-btn ${storyPlaying ? "is-lit" : ""}`}
                              onClick={() => setStoryPlaying((p) => !p)}
                            >
                              {storyPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
                              <span>{storyPlaying ? "Pause Video" : "Play Video"}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            className="oxy-cine-ctrl-btn"
                            aria-label="Next story beat"
                            onClick={() => {
                              setStoryPlaying(false);
                              setBeatIdx((p) => (p + 1) % STORY_BEATS.length);
                            }}
                          >
                            <FaChevronRight aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="oxy-cine-ctrl-btn"
                            onClick={() => {
                              setBeatIdx(0);
                              setStoryPlaying(!reduceMotion);
                            }}
                          >
                            <FaRedo aria-hidden="true" /> Replay
                          </button>
                        </div>

                        <div className="oxy-cine-chip-row" style={{ margin: 0 }}>
                          <span className="oxy-cine-chip">{currentBeat.badgeLeft}</span>
                          <span className="oxy-cine-chip">{currentBeat.badgeRight}</span>
                        </div>
                      </div>

                      <p className="oxy-cine-story-note">
                        *Indicative gross simple interest across 12%–36% p.a. deals (1.5%+GST lender fee).
                        Returns and loan funding are not guaranteed; default risk rests with the lender.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* ================================================================
                  SCENE 2: PLATFORM SCALE & DUAL GATEWAYS
                  ================================================================ */}
              <section
                id="oxy-cine-scene-1"
                className={sceneClass(1)}
                aria-labelledby="oxy-cine-scale-title"
              >
                <div className="oxy-cine-inner">
                  <span className="oxy-cine-pill">Trusted Since 2019 RBI NBFC-P2P Registration</span>
                  <h2 id="oxy-cine-scale-title" className="oxy-cine-h2">
                    How big is this <em>bridge?</em>
                  </h2>

                  <div className="oxy-cine-stats-row">
                    <div className="oxy-cine-stat-card">
                      <div className="oxy-cine-stat-val">₹7,000+ Cr</div>
                      <div className="oxy-cine-stat-label">Facilitated Loan Volume</div>
                      <div className="oxy-cine-stat-sub">Direct individual-to-individual agreements</div>
                    </div>
                    <div className="oxy-cine-stat-card">
                      <div className="oxy-cine-stat-val">3,00,000+</div>
                      <div className="oxy-cine-stat-label">Verified Borrowers</div>
                      <div className="oxy-cine-stat-sub">Checked via digital KYC &amp; bank proofs</div>
                    </div>
                    <div className="oxy-cine-stat-card">
                      <div className="oxy-cine-stat-val">50,000+</div>
                      <div className="oxy-cine-stat-label">Active &amp; Past Lenders</div>
                      <div className="oxy-cine-stat-sub">Settled exclusively through ICICI Trustee Escrow</div>
                    </div>
                  </div>

                  <div className="oxy-cine-gateway-row">
                    <article className="oxy-cine-gateway-card">
                      <div>
                        <h3>For lenders</h3>
                        <p>
                          Explore vetted borrower requests, compare risk grades, and earn up to 1.75%
                          monthly (up to 24% yearly* benchmark) before fees.
                        </p>
                        <div className="oxy-cine-chip-row">
                          <span className="oxy-cine-chip">Up to 1.75%/mo*</span>
                          <span className="oxy-cine-chip">1.5% + GST Fee</span>
                        </div>
                        <Link className="oxy-cine-btn oxy-cine-btn--lime" to={publicPreviewHref("/lender")}>
                          Explore Lending <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="oxy-cine-art-frame oxy-preview-root">
                        <PreviewAudienceIllustration lender={true} />
                      </div>
                    </article>

                    <article className="oxy-cine-gateway-card">
                      <div>
                        <h3>For borrowers</h3>
                        <p>
                          Request funds transparently with digital KYC and compare rates (12%–36% p.a.),
                          charges (4% + GST*), and monthly EMI dates upfront.
                        </p>
                        <div className="oxy-cine-chip-row">
                          <span className="oxy-cine-chip">Up to ₹10L Cap</span>
                          <span className="oxy-cine-chip">1–36 Months</span>
                        </div>
                        <Link className="oxy-cine-btn" to={publicPreviewHref("/borrower")}>
                          Explore Borrowing <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="oxy-cine-art-frame oxy-preview-root">
                        <PreviewAudienceIllustration lender={false} />
                      </div>
                    </article>
                  </div>
                </div>
              </section>

              {/* ================================================================
                  SCENE 3: INTERACTIVE MONEY SANDBOX
                  ================================================================ */}
              <section
                id="oxy-cine-scene-2"
                className={sceneClass(2)}
                aria-labelledby="oxy-cine-sandbox-title"
              >
                <div className="oxy-cine-inner">
                  <div className="oxy-cine-sandbox-grid">
                    <div>
                      <span className="oxy-cine-pill">Interactive Money Playground</span>
                      <h2 id="oxy-cine-sandbox-title" className="oxy-cine-h2">
                        Smart <em>move.</em>
                      </h2>
                      <p className="oxy-cine-lead" style={{ marginBottom: 14 }}>
                        Tap any step to see what happens before a single rupee moves, then test live
                        numbers on the simulator.
                      </p>

                      <div className="oxy-cine-step-list" role="tablist" aria-label="Decision steps">
                        {smartMoveSteps.map((step, idx) => (
                          <button
                            key={step.id}
                            type="button"
                            role="tab"
                            aria-selected={activeStepIdx === idx}
                            className={`oxy-cine-step-btn ${activeStepIdx === idx ? "is-active" : ""}`}
                            onClick={() => setActiveStepIdx(idx)}
                          >
                            <strong>{step.title}</strong>
                            <span>{step.summary}</span>
                          </button>
                        ))}
                      </div>

                      <div className="oxy-cine-disclosure-row">
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/know-your-fees")}>
                          Fees &amp; Charges
                        </Link>
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/emicalculator")}>
                          Full EMI Calculator
                        </Link>
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/know-your-earnings")}>
                          Full Earnings Breakdown
                        </Link>
                      </div>
                    </div>

                    <div className="oxy-cine-card">
                      <div className="oxy-cine-contact-strip" style={{ marginBottom: 12 }}>
                        <h3 style={{ margin: 0, fontSize: "1.2rem" }}>
                          {simMode === "lender" ? "Lender Yield Sandbox" : "Borrower EMI Sandbox"}
                        </h3>
                        <div className="oxy-cine-ctrl-group">
                          <button
                            type="button"
                            className={`oxy-cine-ctrl-btn ${simMode === "lender" ? "is-lit" : ""}`}
                            aria-pressed={simMode === "lender"}
                            onClick={() => setSimMode("lender")}
                          >
                            Lender View
                          </button>
                          <button
                            type="button"
                            className={`oxy-cine-ctrl-btn ${simMode === "borrower" ? "is-lit" : ""}`}
                            aria-pressed={simMode === "borrower"}
                            onClick={() => setSimMode("borrower")}
                          >
                            Borrower View
                          </button>
                        </div>
                      </div>

                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem" }}>
                          <label htmlFor="cine-principal">Amount</label>
                          <strong style={{ color: "var(--cine-lime)" }}>{formatINR(principal)}</strong>
                        </div>
                        <input
                          id="cine-principal"
                          className="oxy-cine-range"
                          type="range"
                          min={25000}
                          max={500000}
                          step={5000}
                          value={principal}
                          onChange={(e) => setPrincipal(Number(e.target.value))}
                        />
                      </div>

                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.86rem" }}>
                          <label htmlFor="cine-tenure">Tenure</label>
                          <strong style={{ color: "var(--cine-lime)" }}>{tenureMonths} Months</strong>
                        </div>
                        <input
                          id="cine-tenure"
                          className="oxy-cine-range"
                          type="range"
                          min={3}
                          max={36}
                          step={3}
                          value={tenureMonths}
                          onChange={(e) => setTenureMonths(Number(e.target.value))}
                        />
                      </div>

                      <div className="oxy-cine-sim-grid" aria-live="polite">
                        {simMode === "lender" ? (
                          <>
                            <div className="oxy-cine-readout">
                              <small>Monthly Payout (up to 1.75%/mo)</small>
                              <strong>{formatINR(monthlyGrossInterest)}/mo</strong>
                              <span>Simple interest before fees</span>
                            </div>
                            <div className="oxy-cine-readout">
                              <small>Annual Benchmark*</small>
                              <strong>{formatINR(indicativeAnnualGross)}/yr</strong>
                              <span>Up to 24% p.a.* (12%–36% range)</span>
                            </div>
                            <div className="oxy-cine-readout">
                              <small>Over {tenureMonths} Months</small>
                              <strong>{formatINR(monthlyGrossInterest * tenureMonths)}</strong>
                              <span>Subject to borrower payments</span>
                            </div>
                            <div className="oxy-cine-readout">
                              <small>Lender Fee Base</small>
                              <strong>{formatINR(lenderPlatformFee)}</strong>
                              <span>1.5% + GST facilitation fee</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="oxy-cine-readout">
                              <small>Illustrative Monthly EMI (18% p.a.)</small>
                              <strong>{formatINR(monthlyEmi)}/mo</strong>
                              <span>Reducing-balance example</span>
                            </div>
                            <div className="oxy-cine-readout">
                              <small>Total Repayment</small>
                              <strong>{formatINR(totalBorrowerRepayment)}</strong>
                              <span>Across {tenureMonths} instalments</span>
                            </div>
                            <div className="oxy-cine-readout">
                              <small>Indicative Rate Band</small>
                              <strong>12%–36% p.a.</strong>
                              <span>Based on verified profile</span>
                            </div>
                            <div className="oxy-cine-readout">
                              <small>Processing Fee Base</small>
                              <strong>{formatINR(borrowerProcessingFee)}</strong>
                              <span>4% + GST* upfront charge</span>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="oxy-cine-cta-row" style={{ marginBottom: 0 }}>
                        <Link
                          className="oxy-cine-btn oxy-cine-btn--lime"
                          to={simMode === "lender" ? "/register" : "/borrower_register"}
                        >
                          {simMode === "lender" ? "Register as Lender" : "Apply as Borrower"}{" "}
                          <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* ================================================================
                  SCENE 4: HEXAGONAL LENDING PROCESS
                  ================================================================ */}
              <section
                id="oxy-cine-scene-3"
                className={sceneClass(3)}
                aria-label="Proven 7-step lending process"
              >
                <div className="oxy-cine-inner oxy-cine-process-wrap oxy-preview-root">
                  <PreviewLendingProcess reducedMotion={reduceMotion} />
                </div>
              </section>

              {/* ================================================================
                  SCENE 5: FAQS, LEADERSHIP & CUSTOMER VOICES
                  ================================================================ */}
              <section
                id="oxy-cine-scene-4"
                className={sceneClass(4)}
                aria-labelledby="oxy-cine-voices-title"
              >
                <div className="oxy-cine-inner">
                  <div className="oxy-cine-contact-strip" style={{ marginBottom: 14 }}>
                    <div>
                      <span className="oxy-cine-pill" style={{ marginBottom: 6 }}>
                        Everything Plain &amp; Clear
                      </span>
                      <h2 id="oxy-cine-voices-title" className="oxy-cine-h2" style={{ margin: 0 }}>
                        Questions, Leadership &amp; <em>Real Voices</em>
                      </h2>
                    </div>

                    {isDesktopViewport && !reduceMotion && (
                      <div className="oxy-cine-voices-bar" style={{ margin: 0 }}>
                        <button
                          type="button"
                          className={`oxy-cine-ctrl-btn ${voicesTab === "faq" ? "is-lit" : ""}`}
                          onClick={() => setVoicesTab("faq")}
                        >
                          Knowledge Center FAQs
                        </button>
                        <button
                          type="button"
                          className={`oxy-cine-ctrl-btn ${voicesTab === "ceo" ? "is-lit" : ""}`}
                          onClick={() => setVoicesTab("ceo")}
                        >
                          CEO &amp; SRS Fintechlabs
                        </button>
                        <button
                          type="button"
                          className={`oxy-cine-ctrl-btn ${voicesTab === "stories" ? "is-lit" : ""}`}
                          onClick={() => setVoicesTab("stories")}
                        >
                          Customer Stories
                        </button>
                      </div>
                    )}
                  </div>

                  {(!isDesktopViewport || reduceMotion || voicesTab === "faq") && (
                    <div className="oxy-cine-faq-grid">
                      <div className="oxy-cine-card">
                        <h3 style={{ marginTop: 0, display: "flex", alignItems: "center", gap: 8 }}>
                          <FaUsers style={{ color: "var(--cine-lime)" }} /> Lender FAQ
                        </h3>
                        {lenderFaqs.map((item, idx) => (
                          <div key={item.question} className="oxy-cine-faq-item">
                            <button
                              type="button"
                              className="oxy-cine-faq-btn"
                              aria-expanded={openLenderFaq === idx}
                              onClick={() => setOpenLenderFaq(openLenderFaq === idx ? -1 : idx)}
                            >
                              <span>{item.question}</span>
                              <FaPlus aria-hidden="true" />
                            </button>
                            <AnimatePresence initial={false}>
                              {openLenderFaq === idx && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  style={{ overflow: "hidden" }}
                                >
                                  <div className="oxy-cine-faq-body">{item.answer}</div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/faqs?category=lender")}>
                          View All Lender FAQs <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="oxy-cine-card">
                        <h3 style={{ marginTop: 0, display: "flex", alignItems: "center", gap: 8 }}>
                          <FaUserCheck style={{ color: "var(--cine-sky)" }} /> Borrower FAQ
                        </h3>
                        {borrowerFaqs.map((item, idx) => (
                          <div key={item.question} className="oxy-cine-faq-item">
                            <button
                              type="button"
                              className="oxy-cine-faq-btn"
                              aria-expanded={openBorrowerFaq === idx}
                              onClick={() => setOpenBorrowerFaq(openBorrowerFaq === idx ? -1 : idx)}
                            >
                              <span>{item.question}</span>
                              <FaPlus aria-hidden="true" />
                            </button>
                            <AnimatePresence initial={false}>
                              {openBorrowerFaq === idx && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  style={{ overflow: "hidden" }}
                                >
                                  <div className="oxy-cine-faq-body">{item.answer}</div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                        <Link className="oxy-cine-mini-link" to={publicPreviewHref("/faqs?category=borrower")}>
                          View All Borrower FAQs <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  )}

                  {(!isDesktopViewport || reduceMotion || voicesTab === "ceo") && (
                    <div className="oxy-cine-leader-grid" style={{ marginTop: !isDesktopViewport || reduceMotion ? 18 : 0 }}>
                      <div className="oxy-cine-card oxy-cine-ceo-row">
                        <img src={ceoPhoto} alt="Mr. Radhakrishna Thatavarti" loading="lazy" />
                        <div>
                          <h3 style={{ margin: "0 0 4px" }}>Word From CEO</h3>
                          <strong style={{ color: "var(--cine-lime)", fontSize: "0.9rem" }}>
                            Mr. Radhakrishna Thatavarti
                          </strong>
                          <p style={{ fontSize: "0.84rem", color: "var(--cine-muted)", margin: "6px 0 12px" }}>
                            Founder &amp; Managing Director guiding a transparent, RBI-regulated P2P
                            marketplace backed by independent Escrow trusteeship.
                          </p>
                          <button type="button" className="oxy-cine-btn" onClick={() => setCeoModalOpen(true)}>
                            Read CEO Letter <FaArrowRight aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="oxy-cine-card">
                        <img
                          src={oxyLogoWhite}
                          alt="OxyLoans"
                          style={{ width: 156, height: "auto", marginBottom: 10 }}
                          loading="lazy"
                        />
                        <h3 style={{ margin: "0 0 8px", color: "var(--cine-lime)" }}>
                          ABOUT SRS FINTECHLABS (OXYLOANS)
                        </h3>
                        <p style={{ fontSize: "0.86rem", color: "var(--cine-muted)", margin: "0 0 14px" }}>
                          SRS Fintechlabs (OxyLoans) connects lenders and borrowers directly under
                          RBI NBFC-P2P Registration (Feb 06, 2019).
                        </p>
                        <button type="button" className="oxy-cine-btn oxy-cine-btn--lime" onClick={() => setAboutModalOpen(true)}>
                          Know More <FaArrowRight aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {(!isDesktopViewport || reduceMotion || voicesTab === "stories") && (
                    <div className="oxy-preview-root" style={{ marginTop: !isDesktopViewport || reduceMotion ? 18 : 0 }}>
                      <PreviewStories />
                    </div>
                  )}
                </div>
              </section>

              {/* ================================================================
                  SCENE 6: READY & REGULATORY FOOTER
                  ================================================================ */}
              <section
                id="oxy-cine-scene-5"
                className={sceneClass(5)}
                aria-labelledby="oxy-cine-contact-title"
              >
                <div className="oxy-cine-inner">
                  <div className="oxy-cine-card oxy-cine-contact-strip">
                    <div>
                      <h2 id="oxy-cine-contact-title" className="oxy-cine-h2" style={{ margin: "0 0 4px" }}>
                        Questions about <em>lending or borrowing?</em>
                      </h2>
                      <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--cine-muted)" }}>
                        Talk with OxyLoans support or review official regulatory disclosures anytime.
                      </p>
                    </div>
                    <div className="oxy-cine-cta-row" style={{ margin: 0 }}>
                      <Link className="oxy-cine-btn oxy-cine-btn--lime" to={publicPreviewHref("/contact-us")}>
                        <FaEnvelope aria-hidden="true" /> Contact Support
                      </Link>
                      <Link className="oxy-cine-btn" to={publicPreviewHref("/grievance-redressal-mechanism")}>
                        Raise a Grievance
                      </Link>
                    </div>
                  </div>

                  <footer className="oxy-cine-card oxy-cine-footer-box">
                    <div className="oxy-cine-contact-strip" style={{ marginBottom: 10 }}>
                      <img src={oxyLogoWhite} alt="OxyLoans" style={{ width: 138, height: "auto" }} loading="lazy" />
                      <div className="oxy-cine-ctrl-group">
                        <a
                          href="https://www.linkedin.com/company/oxyloans"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="oxy-cine-ctrl-btn"
                          aria-label="LinkedIn"
                        >
                          <FaLinkedinIn />
                        </a>
                        <a
                          href="https://www.youtube.com/@oxyloans"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="oxy-cine-ctrl-btn"
                          aria-label="YouTube"
                        >
                          <FaYoutube />
                        </a>
                        <a
                          href="https://www.facebook.com/oxyloans"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="oxy-cine-ctrl-btn"
                          aria-label="Facebook"
                        >
                          <FaFacebookF />
                        </a>
                        <a
                          href="https://www.instagram.com/oxyloans"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="oxy-cine-ctrl-btn"
                          aria-label="Instagram"
                        >
                          <FaInstagram />
                        </a>
                      </div>
                    </div>

                    <div className="oxy-cine-footer-links" style={{ marginTop: 0, marginBottom: 10, paddingTop: 0, paddingBottom: 10, borderTop: "none", borderBottom: "1px solid rgba(200, 249, 121, 0.16)" }}>
                      <span>SRS Fintechlabs (OxyLoans) · Regulatory &amp; Disclosure</span>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                        <Link to={publicPreviewHref("/rbi-directions")}>RBI Directions</Link>
                        <Link to={publicPreviewHref("/transparency")}>Transparency</Link>
                        <Link to={publicPreviewHref("/grievance-redressal-mechanism")}>Grievance Redressal</Link>
                        <Link to={publicPreviewHref("/privacy-policy")}>Privacy Policy</Link>
                        <Link to={publicPreviewHref("/terms")}>Terms</Link>
                      </div>
                    </div>

                    <PublicDisclaimer />
                  </footer>
                </div>
              </section>
            </div>
          </div>
        </main>

        {/* FLOATING BOTTOM CINEMA DOCK */}
        <nav className="oxy-cine-dock" aria-label="Story chapters">
          <div className="oxy-cine-dock-tabs">
            {CINEMA_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                className={`oxy-cine-dock-btn ${activeScene === idx ? "is-active" : ""}`}
                aria-current={activeScene === idx ? "step" : undefined}
                onClick={() => jumpToScene(idx)}
              >
                {scene.label}
              </button>
            ))}
          </div>
          {isDesktopViewport && !reduceMotion && (
            <button
              type="button"
              className={`oxy-cine-tour-btn ${autoTour ? "is-playing" : ""}`}
              aria-pressed={autoTour}
              onClick={() => setAutoTour((prev) => !prev)}
            >
              {autoTour ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
              <span>{autoTour ? "Watching..." : "Auto-Watch"}</span>
            </button>
          )}
        </nav>

        {/* MODALS */}
        <AnimatePresence>
          {ceoModalOpen && (
            <CineDialog label="Word From CEO" onDismiss={() => setCeoModalOpen(false)}>
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">Word From CEO</h4>
                  <small style={{ color: "#0b5c42", fontWeight: 700 }}>
                    Mr. Radhakrishna Thatavarti — Founder &amp; Managing Director
                  </small>
                </div>
                <button
                  type="button"
                  className="oxy-modal-close"
                  onClick={() => setCeoModalOpen(false)}
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>
              <div className="oxy-modal-body">
                <p>
                  At OxyLoans (SRS Fintechlabs Pvt Ltd), our mission since obtaining our RBI NBFC-P2P
                  license in 2019 has been enabling creditworthy borrowers to access funds directly
                  from informed lenders under independent Escrow trusteeship.
                </p>
              </div>
              <button type="button" className="oxy-cine-btn oxy-cine-btn--lime" onClick={() => setCeoModalOpen(false)}>
                Close
              </button>
            </CineDialog>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {aboutModalOpen && (
            <CineDialog label="About SRS Fintechlabs (OxyLoans)" onDismiss={() => setAboutModalOpen(false)}>
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">About SRS Fintechlabs (OxyLoans)</h4>
                  <small style={{ color: "#0b5c42", fontWeight: 700 }}>
                    RBI Registered NBFC-P2P (Certificate dated Feb 06, 2019)
                  </small>
                </div>
                <button
                  type="button"
                  className="oxy-modal-close"
                  onClick={() => setAboutModalOpen(false)}
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>
              <div className="oxy-modal-body">
                <p>
                  OxyLoans.com connects verified individuals, NRIs, and borrowers via digital KYC,
                  risk assessment, and automated Aadhaar e-Sign agreements.
                </p>
              </div>
              <button type="button" className="oxy-cine-btn oxy-cine-btn--lime" onClick={() => setAboutModalOpen(false)}>
                Close
              </button>
            </CineDialog>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {disclosure && (
            <CineDialog label={disclosure.title} onDismiss={() => setDisclosure(null)}>
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">{disclosure.title}</h4>
                  <small style={{ color: "#0b5c42", fontWeight: 700 }}>{disclosure.subtitle}</small>
                </div>
                <button
                  type="button"
                  className="oxy-modal-close"
                  onClick={() => setDisclosure(null)}
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>
              <div className="oxy-modal-body">{disclosure.content}</div>
              <button type="button" className="oxy-cine-btn oxy-cine-btn--lime" onClick={() => setDisclosure(null)}>
                Close
              </button>
            </CineDialog>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
