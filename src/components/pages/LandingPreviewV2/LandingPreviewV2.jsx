import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from "framer-motion";
import {
  FaArrowRight,
  FaChartLine,
  FaChevronUp,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFacebookF,
  FaHandHoldingUsd,
  FaInstagram,
  FaLinkedinIn,
  FaPlus,
  FaShieldAlt,
  FaUserCheck,
  FaUsers,
  FaYoutube,
} from "react-icons/fa";
import { Users as PeopleIcon, Shield as ShieldIcon } from "react-feather";
import PublicDisclaimer from "../../Footer/PublicDisclaimer";
import PreviewFloatingHeader from "../LandingPreview/PreviewFloatingHeader";
import CinematicHeroScene, { HeroHeadline } from "../LandingPreview/CinematicHeroScene";
import PreviewAudienceIllustration from "../LandingPreview/PreviewAudienceIllustration";
import PreviewLendingProcess from "../LandingPreview/PreviewLendingProcess";
import PreviewStories from "../LandingPreview/PreviewStories";
import useGsapLenisScroll from "../LandingPreview/useGsapLenisScroll";
import useScrollChoreography, {
  usePreviewReducedMotion,
  usePreviewTilt,
} from "../LandingPreview/useScrollChoreography";
import { publicPreviewHref } from "../LandingPreview/publicPreviewPaths";
import oxyLogoWhite from "../../../assets/img/landing/oxylogodashboard_white.png";
import ceoPhoto from "../LandingPreview/media/founder.webp";
import "../LandingPreview/LandingPreview.css";
import "../LandingPreview/LandingPreviewCinema.css";
import "./LandingPreviewV2.css";

const formatINR = (value) =>
  `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(value))}`;

function NeuDialog({ label, onDismiss, children }) {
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
      className="oxy-neu-dialog"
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

const smartMoveSteps = [
  {
    id: "request",
    title: "1. Loan Request & KYC",
    summary:
      "Borrowers complete identity and bank checks before listing a request, while lenders complete registration and risk-profile verification.",
    detail:
      "Verified documentation feeds an objective credit assessment so prospective lenders can inspect borrower particulars before funding.",
  },
  {
    id: "terms",
    title: "2. Review Terms & Risk",
    summary:
      "Compare proposed rates (12%–36% p.a. simple interest; up to 1.75%/mo monthly payout deals), tenure, and borrower risk before committing.",
    detail:
      "Returns are not guaranteed and lenders bear default risk. Borrowers see applicable charges (4% + GST* upfront fee) and total repayment upfront.",
  },
  {
    id: "escrow",
    title: "3. Aadhaar e-Sign & Escrow",
    summary:
      "Matched participants execute an Aadhaar OTP e-Sign agreement; funds flow strictly via ICICI Bank Trustee-monitored Escrow.",
    detail:
      "OxyLoans never pools client funds directly. Repayments flow back into the lender's Escrow wallet for transparent tracking.",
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
    question: "How are borrowers selected?",
    answer:
      "The platform assesses borrower information and provides a credit assessment for prospective lenders to review before deciding whether to lend.",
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
    question: "What is the verification process?",
    answer:
      "Submit the identity and income documents requested during registration. The platform reviews your application and may request further information.",
  },
  {
    question: "How long does it take to get a loan?",
    answer:
      "Timing depends on verification, lender participation and completion of the loan agreement. Submitting a request does not guarantee funding.",
  },
];

const metricCards = [
  {
    target: 7000,
    prefix: "₹",
    suffix: "+",
    unit: "Crores",
    badge: "Cumulative Scale",
    label: "Loans Facilitated",
    caption: "Across verified individual P2P loan agreements on the marketplace",
    icon: FaChartLine,
  },
  {
    target: 300000,
    prefix: "",
    suffix: "+",
    unit: "Borrowers",
    badge: "Verified KYC",
    label: "Active & Historical",
    caption: "Individuals completing digital Aadhaar, PAN & income evaluation",
    icon: FaUserCheck,
  },
  {
    target: 50000,
    prefix: "",
    suffix: "+",
    unit: "Lenders",
    badge: "Direct Participation",
    label: "P2P Investors",
    caption: "Participating across diversified deals via Trustee Escrow flows",
    icon: FaUsers,
  },
];

function NeuMetricPod({ item, reducedMotion }) {
  const [displayValue, setDisplayValue] = useState(item.target);
  const podRef = useRef(null);
  const hasAnimated = useRef(false);
  const Icon = item.icon;

  useEffect(() => {
    const node = podRef.current;
    if (!node || reducedMotion) {
      setDisplayValue(item.target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const start = performance.now();
            const duration = 1200;
            const step = (now) => {
              const t = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - t, 3);
              setDisplayValue(Math.round(item.target * eased));
              if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [item.target, reducedMotion]);

  return (
    <article ref={podRef} className="oxy-neu-metric-pod" data-preview-reveal="">
      <div className="oxy-neu-metric-top">
        <div className="oxy-neu-dial-well" aria-hidden="true">
          <span className="oxy-neu-dial-ring" />
          <Icon />
        </div>
        <span className="oxy-neu-metric-badge">{item.badge}</span>
      </div>
      <div className="oxy-neu-metric-value">
        {item.prefix}
        {displayValue.toLocaleString("en-IN")}
        {item.suffix}
      </div>
      <div className="oxy-neu-metric-label">
        {item.unit} · {item.label}
      </div>
      <p className="oxy-neu-metric-caption">{item.caption}</p>
    </article>
  );
}

function NeuGatewayCard({ isLender, tag, title, body, chips, ctaLabel, ctaTo }) {
  const tilt = usePreviewTilt();

  return (
    <article
      className="oxy-neu-gateway-card"
      data-preview-reveal=""
      {...tilt}
    >
      <div>
        <span className="oxy-neu-gateway-tag">
          {isLender ? <FaShieldAlt aria-hidden="true" /> : <FaHandHoldingUsd aria-hidden="true" />}
          {tag}
        </span>
        <h3>{title}</h3>
        <p>{body}</p>
        <div className="oxy-neu-chip-list">
          {chips.map((chip) => (
            <span key={chip} className="oxy-neu-pressed-chip">
              {chip}
            </span>
          ))}
        </div>
        <Link className="oxy-neu-btn oxy-neu-btn--primary" to={publicPreviewHref(ctaTo)}>
          {ctaLabel} <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="oxy-neu-art-well">
        <PreviewAudienceIllustration lender={isLender} />
      </div>
    </article>
  );
}

function NeuFAQColumn({ idPrefix, title, icon: Icon, questions, allLabel, allTo }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="oxy-neu-faq-column" data-preview-reveal="">
      <div className="oxy-neu-faq-col-head">
        <div className="oxy-neu-dial-well" style={{ width: 46, height: 46 }} aria-hidden="true">
          <Icon />
        </div>
        <h3>{title}</h3>
      </div>
      <div className="oxy-neu-faq-list">
        {questions.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `${idPrefix}-panel-${idx}`;
          return (
            <div
              key={item.question}
              className={`oxy-neu-faq-item ${isOpen ? "is-open" : ""}`}
            >
              <button
                type="button"
                className="oxy-neu-faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              >
                <span>{item.question}</span>
                <span className="oxy-neu-faq-plus" aria-hidden="true">
                  <FaPlus />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="oxy-neu-faq-answer">{item.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      {allTo && (
        <div style={{ marginTop: 18 }}>
          <Link className="oxy-neu-inline-link" to={publicPreviewHref(allTo)}>
            {allLabel} <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

export default function LandingPreviewV2() {
  const location = useLocation();
  const pageRef = useRef(null);
  const threeScrollRef = useRef(0);
  const tabRefs = useRef([]);
  const hookReducedMotion = usePreviewReducedMotion();
  const [mediaReducedMotion, setMediaReducedMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const reduceMotion = hookReducedMotion || mediaReducedMotion;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setMediaReducedMotion(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const scrollProgress = useMotionValue(0);
  const smoothProgress = useSpring(scrollProgress, { stiffness: 110, damping: 28, mass: 0.35 });

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [ceoModalOpen, setCeoModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [disclosure, setDisclosure] = useState(null);

  // Interactive workbench states
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [simMode, setSimMode] = useState("lender");
  const [principal, setPrincipal] = useState(100000);
  const [tenureMonths, setTenureMonths] = useState(12);

  useScrollChoreography(pageRef, reduceMotion);

  const { scrollToTop } = useGsapLenisScroll({
    pageRef,
    reducedMotion: reduceMotion,
    modalOpen: ceoModalOpen || aboutModalOpen || Boolean(disclosure),
    scrollProgress,
    threeScrollRef,
    onScrolledChange: setShowBackToTop,
  });

  useEffect(() => {
    if (location.hash === "#fair-practices-code") {
      setDisclosure(disclosureDetails.fairpractices);
    }
  }, [location.hash]);

  // Verified P2P calculations:
  // Lender monthly payout benchmark: up to 1.75% monthly (simple monthly interest before 1.5% + GST fee)
  const monthlyGrossInterest = principal * 0.0175;
  const indicativeAnnualGross = principal * 0.24; // up to 24% yearly* benchmark across 12%-36% p.a. deals
  const lenderPlatformFee = principal * 0.015; // 1.5% + GST lender platform fee base

  // Borrower illustrative reducing-balance EMI at 18% p.a. mid-band (12%-36% p.a. range)
  const borrowerAnnualRate = 18;
  const r = borrowerAnnualRate / 1200;
  const factor = Math.pow(1 + r, tenureMonths);
  const monthlyEmi = (principal * r * factor) / (factor - 1);
  const totalBorrowerRepayment = monthlyEmi * tenureMonths;
  const borrowerProcessingFee = principal * 0.04; // 4% + GST* upfront charge

  const handleStepKeyDown = (event, idx) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = (idx + 1) % smartMoveSteps.length;
      setActiveStepIndex(next);
      tabRefs.current[next]?.focus();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = (idx - 1 + smartMoveSteps.length) % smartMoveSteps.length;
      setActiveStepIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  const activeStep = smartMoveSteps[activeStepIndex];

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={pageRef}
        className="oxy-neu-root"
        data-gsap-scroll={reduceMotion ? "false" : "true"}
      >
        <div className="oxy-preview-root oxy-preview-chrome oxy-neu-chrome">
          <a className="oxy-neu-skip" href="#oxy-neu-main">
            Skip to content
          </a>
          <PreviewFloatingHeader homePath="/landing-previewv2" />
        </div>

        <motion.div
          className="oxy-neu-progress"
          style={{ scaleX: smoothProgress, transformOrigin: "left" }}
        />

        <main id="oxy-neu-main" tabIndex={-1}>
          {/* 1. SCULPTED DARK-EMERALD NEUMORPHIC HERO */}
          <section className="oxy-neu-hero" aria-labelledby="oxy-preview-headline">
            <div className="oxy-neu-container">
              <div className="oxy-neu-hero-grid">
                <div>
                  <div className="oxy-neu-campaign-well">
                    <span className="oxy-neu-pulse-dot" aria-hidden="true" />
                    <span className="oxy-neu-campaign-tag">OUR NEW CAMPAIGNS</span>
                    <span className="oxy-neu-campaign-num">7000 CRORES P2P LOANS</span>
                  </div>

                  <div className="oxy-preview-root">
                    <HeroHeadline />
                  </div>

                  <p className="oxy-neu-hero-sub">
                    OxyLoans connects people who want to lend with people seeking a loan. Experience
                    our sculpted step-by-step P2P journey powered by RBI-regulated Trustee Escrow.
                  </p>

                  <div className="oxy-neu-cta-row">
                    <Link className="oxy-neu-btn-lime" to={publicPreviewHref("/lender")}>
                      Explore Lending <FaArrowRight aria-hidden="true" />
                    </Link>
                    <Link className="oxy-neu-btn-dark" to={publicPreviewHref("/borrower")}>
                      Explore Borrowing <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="oxy-neu-trust-pods" aria-label="Platform highlights">
                    <div className="oxy-neu-trust-pod">
                      <strong>RBI NBFC-P2P</strong>
                      <span>Registered CoR since Feb 2019</span>
                    </div>
                    <div className="oxy-neu-trust-pod">
                      <strong>ICICI Escrow</strong>
                      <span>Trustee-monitored fund flows</span>
                    </div>
                    <div className="oxy-neu-trust-pod">
                      <strong>Aadhaar e-Sign</strong>
                      <span>Upfront terms before signing</span>
                    </div>
                  </div>
                </div>

                <div className="oxy-neu-stage-bezel">
                  <div className="oxy-neu-stage-well oxy-preview-root">
                    <CinematicHeroScene scrollProgressRef={threeScrollRef} />
                  </div>
                </div>
              </div>

              <div className="oxy-neu-hero-disclosures">
                <Link className="oxy-neu-disclosure-chip" to={publicPreviewHref("/transparency")}>
                  Transparency and Disclosure <FaArrowRight aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  id="fair-practices-code"
                  className="oxy-neu-disclosure-chip"
                  onClick={() => setDisclosure(disclosureDetails.fairpractices)}
                >
                  Fair Practices Code <FaExternalLinkAlt aria-hidden="true" />
                </button>
                <Link
                  className="oxy-neu-disclosure-chip"
                  to={publicPreviewHref("/grievance-redressal-mechanism")}
                >
                  Grievance Redressal <FaArrowRight aria-hidden="true" />
                </Link>
                <Link className="oxy-neu-disclosure-chip" to={publicPreviewHref("/rbi-directions")}>
                  RBI Directions <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* 2. EXTRUDED MILESTONE PODS */}
          <section className="oxy-neu-section oxy-neu-section--tight" aria-label="Platform scale">
            <div className="oxy-neu-container">
              <div className="oxy-neu-metrics-grid">
                {metricCards.map((item) => (
                  <NeuMetricPod key={item.label} item={item} reducedMotion={reduceMotion} />
                ))}
              </div>
              <p className="oxy-neu-metrics-footnote">
                Cumulative platform milestones since 2019 RBI NBFC-P2P registration. Returns are not
                guaranteed; loans remain subject to KYC verification and lender participation.
              </p>
            </div>
          </section>

          {/* 3. DUAL GATEWAY CARDS */}
          <section className="oxy-neu-section oxy-neu-section--tight" aria-label="Choose your path">
            <div className="oxy-neu-container">
              <div className="oxy-neu-gateway-grid">
                <NeuGatewayCard
                  isLender={true}
                  tag="Lender Participation"
                  title="For lenders"
                  body="Review verified borrower requests, risk grading, and proposed repayment schedules. Earn up to 1.75% monthly (up to 24% yearly* benchmark) on funded agreements."
                  chips={["Up to 1.75%/mo*", "12%–36% p.a.", "1.5% + GST Fee"]}
                  ctaLabel="Explore Lending"
                  ctaTo="/lender"
                />
                <NeuGatewayCard
                  isLender={false}
                  tag="Borrower Funding"
                  title="For borrowers"
                  body="Submit a transparent loan request with digital KYC and income records. Review EMI terms, tenure options (1–36 months), and applicable charges before e-Signing."
                  chips={["Up to ₹10L Cap", "4% + GST* Fee", "No Hidden Charges"]}
                  ctaLabel="Explore Borrowing"
                  ctaTo="/borrower"
                />
              </div>
            </div>
          </section>

          {/* 4. SMART MOVE & INTERACTIVE NEUMORPHIC P2P ESTIMATOR */}
          <section
            className="oxy-neu-section"
            aria-labelledby="oxy-neu-smart-heading"
          >
            <div className="oxy-neu-container">
              <div className="oxy-neu-workbench" data-preview-reveal="">
                <div>
                  <span className="oxy-neu-eyebrow">Interactive Decision Walkthrough</span>
                  <h2 className="oxy-neu-heading" id="oxy-neu-smart-heading">
                    Smart <em>move.</em>
                  </h2>
                  <p className="oxy-neu-lead" style={{ marginBottom: 16 }}>
                    <strong>See the terms before you decide.</strong> Inspect each stage from
                    verification to Aadhaar e-Sign and Trustee Escrow settlement.
                  </p>

                  <div
                    className="oxy-neu-step-tabs"
                    role="tablist"
                    aria-label="How a loan is agreed"
                  >
                    {smartMoveSteps.map((step, idx) => {
                      const isActive = activeStepIndex === idx;
                      return (
                        <button
                          key={step.id}
                          ref={(el) => {
                            tabRefs.current[idx] = el;
                          }}
                          type="button"
                          role="tab"
                          id={`neu-step-tab-${step.id}`}
                          aria-selected={isActive}
                          aria-controls={`neu-step-panel-${step.id}`}
                          tabIndex={isActive ? 0 : -1}
                          className={`oxy-neu-step-tab ${isActive ? "is-active" : ""}`}
                          onClick={() => setActiveStepIndex(idx)}
                          onKeyDown={(e) => handleStepKeyDown(e, idx)}
                        >
                          <span className="oxy-neu-step-num">{idx + 1}</span>
                          <span className="oxy-neu-step-copy">
                            <strong>{step.title}</strong>
                            <span>{step.summary}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    id={`neu-step-panel-${activeStep.id}`}
                    role="tabpanel"
                    aria-labelledby={`neu-step-tab-${activeStep.id}`}
                    className="oxy-neu-readout-pod"
                    style={{ marginBottom: 18 }}
                  >
                    <small>Active Stage Detail</small>
                    <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.55 }}>
                      {activeStep.detail}
                    </p>
                  </div>

                  <nav className="oxy-neu-trust-nav" aria-label="Before you participate">
                    <Link className="oxy-neu-btn" to={publicPreviewHref("/know-your-fees")}>
                      Fees &amp; Charges
                    </Link>
                    <Link className="oxy-neu-btn" to={publicPreviewHref("/transparency")}>
                      Risk Disclosures
                    </Link>
                    <Link className="oxy-neu-btn" to={publicPreviewHref("/privacy-policy")}>
                      Data Privacy
                    </Link>
                  </nav>
                </div>

                {/* Live Tactile Estimator */}
                <div className="oxy-neu-sim-card" aria-label="Live P2P Yield and EMI Estimator">
                  <div className="oxy-neu-sim-header">
                    <div>
                      <span className="oxy-neu-eyebrow" style={{ marginBottom: 4 }}>
                        Live Tactile Simulator
                      </span>
                      <h3 style={{ margin: 0, fontSize: "1.3rem", fontWeight: 800 }}>
                        {simMode === "lender" ? "Lender Yield Estimator" : "Borrower EMI Estimator"}
                      </h3>
                    </div>

                    <div className="oxy-neu-mode-switch" role="group" aria-label="Calculator mode">
                      <button
                        type="button"
                        className={`oxy-neu-mode-btn ${simMode === "lender" ? "is-active" : ""}`}
                        aria-pressed={simMode === "lender"}
                        onClick={() => setSimMode("lender")}
                      >
                        Lender View
                      </button>
                      <button
                        type="button"
                        className={`oxy-neu-mode-btn ${simMode === "borrower" ? "is-active" : ""}`}
                        aria-pressed={simMode === "borrower"}
                        onClick={() => setSimMode("borrower")}
                      >
                        Borrower View
                      </button>
                    </div>
                  </div>

                  <div className="oxy-neu-slider-block">
                    <div className="oxy-neu-slider-label">
                      <label htmlFor="neu-principal-range">
                        <span>Principal Amount</span>
                      </label>
                      <span className="oxy-neu-slider-val">{formatINR(principal)}</span>
                    </div>
                    <input
                      id="neu-principal-range"
                      type="range"
                      className="oxy-neu-range"
                      min={25000}
                      max={500000}
                      step={5000}
                      value={principal}
                      onChange={(e) => setPrincipal(Number(e.target.value))}
                    />
                  </div>

                  <div className="oxy-neu-slider-block">
                    <div className="oxy-neu-slider-label">
                      <label htmlFor="neu-tenure-range">
                        <span>Loan Tenure</span>
                      </label>
                      <span className="oxy-neu-slider-val">{tenureMonths} Months</span>
                    </div>
                    <input
                      id="neu-tenure-range"
                      type="range"
                      className="oxy-neu-range"
                      min={3}
                      max={36}
                      step={3}
                      value={tenureMonths}
                      onChange={(e) => setTenureMonths(Number(e.target.value))}
                    />
                  </div>

                  <div className="oxy-neu-readout-grid" aria-live="polite">
                    {simMode === "lender" ? (
                      <>
                        <div className="oxy-neu-readout-pod">
                          <small>Monthly Payout (up to 1.75%/mo)</small>
                          <strong>{formatINR(monthlyGrossInterest)}/mo</strong>
                          <span>Simple interest before fees</span>
                        </div>
                        <div className="oxy-neu-readout-pod">
                          <small>Indicative Annual Benchmark*</small>
                          <strong>{formatINR(indicativeAnnualGross)}/yr</strong>
                          <span>Up to 24% yearly* (12%–36% range)</span>
                        </div>
                        <div className="oxy-neu-readout-pod">
                          <small>Gross Over {tenureMonths} Months</small>
                          <strong>{formatINR(monthlyGrossInterest * tenureMonths)}</strong>
                          <span>Subject to timely repayments</span>
                        </div>
                        <div className="oxy-neu-readout-pod">
                          <small>Lender Platform Fee Base</small>
                          <strong>{formatINR(lenderPlatformFee)}</strong>
                          <span>1.5% + GST on facilitation</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="oxy-neu-readout-pod">
                          <small>Illustrative Monthly EMI (18% p.a.)</small>
                          <strong>{formatINR(monthlyEmi)}/mo</strong>
                          <span>Reducing-balance estimate</span>
                        </div>
                        <div className="oxy-neu-readout-pod">
                          <small>Total Estimated Repayment</small>
                          <strong>{formatINR(totalBorrowerRepayment)}</strong>
                          <span>Across {tenureMonths} monthly EMIs</span>
                        </div>
                        <div className="oxy-neu-readout-pod">
                          <small>Indicative Rate Band</small>
                          <strong>12%–36% p.a.</strong>
                          <span>Set by borrower credit profile</span>
                        </div>
                        <div className="oxy-neu-readout-pod">
                          <small>Processing Fee Base</small>
                          <strong>{formatINR(borrowerProcessingFee)}</strong>
                          <span>4% + GST* upfront charge</span>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="oxy-neu-sim-note">
                    {simMode === "lender"
                      ? "*Illustrative figures only — returns are never guaranteed. Borrower credit risk rests with the lender; Trustee Escrow manages settlement flows only."
                      : "*Illustrative reducing-balance example at 18% p.a. Final sanction, interest rate, and fee depend on verification and lender participation."}
                  </p>

                  <div className="oxy-neu-sim-actions">
                    <Link
                      className="oxy-neu-btn oxy-neu-btn--primary"
                      to={publicPreviewHref(
                        simMode === "lender" ? "/know-your-earnings" : "/emicalculator"
                      )}
                    >
                      {simMode === "lender" ? "Full Earnings Breakdown" : "Open Full EMI Calculator"}{" "}
                      <FaArrowRight aria-hidden="true" />
                    </Link>
                    <Link
                      className="oxy-neu-btn"
                      to={simMode === "lender" ? "/register" : "/borrower_register"}
                    >
                      {simMode === "lender" ? "Register as Lender" : "Apply as Borrower"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. PRESERVED HEXAGONAL LENDING PROCESS IN NEUMORPHIC CRADLE */}
          <div className="oxy-neu-hex-cradle oxy-preview-root">
            <PreviewLendingProcess reducedMotion={reduceMotion} />
          </div>

          {/* 6. PLAN YOUR FINANCES */}
          <section
            className="oxy-neu-section oxy-neu-section--tight"
            id="quick-loans"
            aria-labelledby="oxy-neu-plan-heading"
          >
            <div className="oxy-neu-container">
              <span className="oxy-neu-eyebrow">Financial Planning Tools</span>
              <h2 className="oxy-neu-heading" id="oxy-neu-plan-heading">
                Plan your <em>finances.</em>
              </h2>
              <div className="oxy-neu-plan-grid">
                <div className="oxy-neu-plan-card" data-preview-reveal="">
                  <div className="oxy-neu-plan-left">
                    <div className="oxy-neu-plan-icon" aria-hidden="true">
                      <PeopleIcon />
                    </div>
                    <div>
                      <h3>Plan your borrowing</h3>
                      <p>
                        Check whether you qualify, prepare your income documents and estimate a
                        monthly instalment.
                      </p>
                      <Link
                        className="oxy-neu-inline-link"
                        to={publicPreviewHref("/emicalculator")}
                      >
                        Estimate your EMI <FaArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <Link
                    to="/borrower_register"
                    className="oxy-neu-circle-btn"
                    aria-label="Borrower Portal"
                  >
                    <FaArrowRight aria-hidden="true" />
                  </Link>
                </div>

                <div className="oxy-neu-plan-card" data-preview-reveal="">
                  <div className="oxy-neu-plan-left">
                    <div className="oxy-neu-plan-icon" aria-hidden="true">
                      <ShieldIcon />
                    </div>
                    <div>
                      <h3>Plan your lending</h3>
                      <p>
                        Compare a loan request with your budget and explore how the proposed rate
                        affects scheduled repayments.
                      </p>
                      <Link
                        className="oxy-neu-inline-link"
                        to={publicPreviewHref("/know-your-earnings")}
                      >
                        Estimate repayments <FaArrowRight aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <Link
                    to="/register"
                    className="oxy-neu-circle-btn"
                    aria-label="Lender Portal"
                  >
                    <FaArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 7. NEUMORPHIC KNOWLEDGE CENTER */}
          <section
            className="oxy-neu-section oxy-neu-section--tight"
            id="knowledge-center"
            aria-labelledby="oxy-neu-faq-heading"
          >
            <div className="oxy-neu-container">
              <span className="oxy-neu-eyebrow">Clarity &amp; Risk Awareness</span>
              <h2 className="oxy-neu-heading" id="oxy-neu-faq-heading">
                Knowledge <em>center</em>
              </h2>
              <div className="oxy-neu-faq-grid">
                <NeuFAQColumn
                  idPrefix="neu-lender-faq"
                  title="Lender FAQ"
                  icon={FaUsers}
                  questions={lenderFaqs}
                  allLabel="View All Lender FAQs"
                  allTo="/faqs?category=lender"
                />
                <NeuFAQColumn
                  idPrefix="neu-borrower-faq"
                  title="Borrower FAQ"
                  icon={FaUserCheck}
                  questions={borrowerFaqs}
                  allLabel="View All Borrower FAQs"
                  allTo="/faqs?category=borrower"
                />
              </div>
            </div>
          </section>

          {/* 8. LEADERSHIP & SRS FINTECHLABS */}
          <section
            className="oxy-neu-section oxy-neu-section--tight"
            id="about-us"
            aria-label="Leadership and company information"
          >
            <div className="oxy-neu-container">
              <div className="oxy-neu-leadership-grid">
                <div className="oxy-neu-ceo-card" data-preview-reveal="">
                  <div className="oxy-neu-photo-well">
                    <img
                      src={ceoPhoto}
                      alt="Mr. Radhakrishna Thatavarti"
                      loading="lazy"
                      decoding="async"
                      width="620"
                      height="652"
                    />
                  </div>
                  <div>
                    <h3>Word From CEO</h3>
                    <span className="oxy-neu-ceo-name">Mr. Radhakrishna Thatavarti</span>
                    <span className="oxy-neu-ceo-role">Founder &amp; Managing Director</span>
                    <p>
                      A short note from our CEO about OxyLoans&apos; vision for a transparent,
                      responsible and inclusive P2P lending ecosystem, and our continued commitment
                      to the trust of our lenders and borrowers.
                    </p>
                    <button
                      type="button"
                      className="oxy-neu-btn"
                      onClick={() => setCeoModalOpen(true)}
                    >
                      Read More <FaArrowRight aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="oxy-neu-about-card oxy-neu-dark-section" data-preview-reveal="">
                  <img
                    src={oxyLogoWhite}
                    alt="OxyLoans"
                    className="oxy-neu-about-logo"
                    loading="lazy"
                    decoding="async"
                    width="1000"
                    height="256"
                  />
                  <h3>ABOUT SRS FINTECHLABS (OXYLOANS)</h3>
                  <p>
                    SRS Fintechlabs (OxyLoans) is an RBI-regulated P2P lending platform that
                    connects lenders and borrowers directly through a secure, transparent and
                    technology-driven marketplace.
                  </p>
                  <div>
                    <button
                      type="button"
                      className="oxy-neu-btn-lime"
                      onClick={() => setAboutModalOpen(true)}
                    >
                      Know More <FaArrowRight aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. COMMUNITY TESTIMONIALS */}
          <div className="oxy-neu-stories-wrap oxy-preview-root">
            <PreviewStories />
          </div>

          {/* 10. CONTACT BAR */}
          <section
            className="oxy-neu-section oxy-neu-section--tight"
            id="contact"
            aria-labelledby="oxy-neu-contact-heading"
          >
            <div className="oxy-neu-container">
              <div className="oxy-neu-contact-pill" data-preview-reveal="">
                <div className="oxy-neu-contact-left">
                  <div className="oxy-neu-dial-well" aria-hidden="true">
                    <FaEnvelope />
                  </div>
                  <h2 id="oxy-neu-contact-heading">
                    Questions about <em>lending or borrowing?</em>
                  </h2>
                </div>
                <div className="oxy-neu-contact-actions">
                  <Link
                    className="oxy-neu-btn oxy-neu-btn--primary"
                    to={publicPreviewHref("/contact-us")}
                  >
                    Contact support <FaArrowRight aria-hidden="true" />
                  </Link>
                  <Link
                    className="oxy-neu-btn"
                    to={publicPreviewHref("/grievance-redressal-mechanism")}
                  >
                    Raise a grievance
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 11. HIGH-CONTRAST DARK NEUMORPHIC FOOTER */}
        <footer className="oxy-neu-footer oxy-neu-dark-section">
          <div className="oxy-neu-container">
            <div className="oxy-neu-footer-top">
              <div className="oxy-neu-footer-brand">
                <img
                  src={oxyLogoWhite}
                  alt="OxyLoans"
                  loading="lazy"
                  decoding="async"
                  width="1000"
                  height="256"
                />
                <span>SRS Fintechlabs (OxyLoans)</span>
              </div>

              <nav className="oxy-neu-footer-nav" aria-label="Footer Links">
                <a href="#about-us">About Us</a>
                <Link to={publicPreviewHref("/lender")}>For Lenders</Link>
                <Link to={publicPreviewHref("/borrower")}>For Borrowers</Link>
                <a href="#knowledge-center">Knowledge Center</a>
                <Link to={publicPreviewHref("/contact-us")}>Contact Us</Link>
              </nav>

              <div className="oxy-neu-socials">
                <a
                  href="https://www.linkedin.com/company/oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-neu-social-pod"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://www.youtube.com/@oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-neu-social-pod"
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>
                <a
                  href="https://www.facebook.com/oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-neu-social-pod"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.instagram.com/oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-neu-social-pod"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            <PublicDisclaimer />

            <div className="oxy-neu-footer-bottom">
              <span id="oxy-neu-footer-reg-label">Regulatory &amp; Disclosure</span>
              <nav
                className="oxy-neu-footer-disclosures"
                aria-labelledby="oxy-neu-footer-reg-label"
              >
                {[
                  ["RBI Directions", "/rbi-directions"],
                  ["Transparency and Disclosure", "/transparency"],
                  ["Grievance Redressal", "/grievance-redressal-mechanism"],
                  ["Privacy Policy", "/privacy-policy"],
                  ["Terms of Service", "/terms"],
                ].map(([label, path], idx) => (
                  <React.Fragment key={path}>
                    {idx > 0 && <span aria-hidden="true">|</span>}
                    <Link to={publicPreviewHref(path)}>{label}</Link>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </div>
        </footer>

        {/* ACCESSIBLE DIALOGS */}
        <AnimatePresence>
          {ceoModalOpen && (
            <NeuDialog label="Word From CEO" onDismiss={() => setCeoModalOpen(false)}>
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">Word From CEO</h4>
                  <small style={{ color: "var(--neu-emerald)", fontWeight: 700 }}>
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
                  <strong>Dear Valued Lenders, Borrowers, and Partners,</strong>
                </p>
                <p>
                  At OxyLoans (SRS Fintechlabs Pvt Ltd), our mission since obtaining our RBI
                  NBFC-P2P license in 2019 has been centered on financial democratization. By
                  enabling creditworthy borrowers to access timely funds directly from informed
                  lenders, we eliminate the inefficiencies of traditional banking spreads while
                  maximizing transparency and capital safety.
                </p>
                <p>
                  We have proudly facilitated over ₹7,000+ Crores of credit across 3,00,000+
                  borrowers, governed by independent Escrow trusteeship and rigorous algorithmic
                  risk evaluation.
                </p>
                <p>
                  <strong>Direct Connect:</strong>
                  <br />
                  Email:{" "}
                  <a href="mailto:radhakrishna.t@oxyloans.com" style={{ color: "var(--neu-emerald)" }}>
                    radhakrishna.t@oxyloans.com
                  </a>
                  <br />
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/oxyradhakrishna"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--neu-emerald)" }}
                  >
                    linkedin.com/in/oxyradhakrishna
                  </a>
                </p>
              </div>
              <button
                type="button"
                className="oxy-neu-btn oxy-neu-btn--primary"
                onClick={() => setCeoModalOpen(false)}
              >
                Close
              </button>
            </NeuDialog>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {aboutModalOpen && (
            <NeuDialog
              label="About SRS Fintechlabs (OxyLoans)"
              onDismiss={() => setAboutModalOpen(false)}
            >
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">About SRS Fintechlabs (OxyLoans)</h4>
                  <small style={{ color: "var(--neu-emerald)", fontWeight: 700 }}>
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
                  OxyLoans.com is a FinTech platform encouraging Peer-to-Peer Lending (P2PL) and
                  Peer-to-Peer Investing (P2PI). Tax-paying individuals, NRIs, and HNIs participate
                  as lenders to explore monthly yield deals by funding vetted borrowers directly.
                </p>
                <p>
                  Our credit assessment technology evaluates alternative credit signals,
                  underwriting checks, and automated Aadhaar e-Sign agreement preparation for
                  smooth, transparent transactions.
                </p>
              </div>
              <button
                type="button"
                className="oxy-neu-btn oxy-neu-btn--primary"
                onClick={() => setAboutModalOpen(false)}
              >
                Close
              </button>
            </NeuDialog>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {disclosure && (
            <NeuDialog label={disclosure.title} onDismiss={() => setDisclosure(null)}>
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">{disclosure.title}</h4>
                  <small style={{ color: "var(--neu-emerald)", fontWeight: 700 }}>
                    {disclosure.subtitle}
                  </small>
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
              <button
                type="button"
                className="oxy-neu-btn oxy-neu-btn--primary"
                onClick={() => setDisclosure(null)}
              >
                Close
              </button>
            </NeuDialog>
          )}
        </AnimatePresence>

        <button
          type="button"
          className={`oxy-neu-top-btn ${showBackToTop ? "is-visible" : ""}`}
          tabIndex={showBackToTop ? 0 : -1}
          aria-hidden={!showBackToTop}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <FaChevronUp aria-hidden="true" />
        </button>
      </div>
    </MotionConfig>
  );
}
