import React, { useEffect, useLayoutEffect, useState, useRef } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring } from "framer-motion";
import {
  FaArrowRight,
  FaChevronUp,
  FaUsers,
  FaUserCheck,
  FaEnvelope,
  FaLinkedinIn,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { Users as PeopleIcon, Shield as ShieldIcon } from "react-feather";
import PreviewFAQGroup from "./PreviewFAQGroup";
import PreviewStories from "./PreviewStories";
import PublicDisclaimer from "../../Footer/PublicDisclaimer";
import PreviewWaves from "./PreviewWaves";
import PreviewLightField from "./PreviewLightField";
import PreviewGatewayCards from "./PreviewGatewayCards";
import PreviewMetrics from "./PreviewMetrics";

import PreviewFloatingHeader from "./PreviewFloatingHeader";
import oxyLogoWhite from "../../../assets/img/landing/oxylogodashboard_white.png";
import ceoPhoto from "./media/founder.webp";
import PreviewLendingProcess from "./PreviewLendingProcess";
import CinematicHeroScene, { HeroHeadline } from "./CinematicHeroScene";
import useGsapLenisScroll from "./useGsapLenisScroll";
import useScrollChoreography, { usePreviewReducedMotion } from "./useScrollChoreography";
import { previewV3Home, publicPageLocation, publicPreviewHref } from "./publicPreviewPaths";
import "./LandingPreview.css";
import "./LandingPreviewCinema.css";
import "./PreviewWaveMotion.css";

const PreviewPublicView = React.lazy(() => import("./PreviewPublicView"));

function PreviewDialog({ label, onDismiss, children }) {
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
      className="oxy-modal-card oxy-preview-dialog"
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

const lenderFaqs = [
  { question: "What is peer-to-peer lending?", answer: "Individual lenders fund loans to borrowers. OxyLoans facilitates the process. The lender decides whether to participate and bears the risk of a borrower missing payments." },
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
  { question: "What should I compare before accepting an offer?", answer: "Check the amount you will receive, applicable charges, total repayment and instalment dates. The EMI calculator can help you explore the schedule." },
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

const disclosureDetails = {
  transparency: {
    title: "Transparency and Disclosure",
    subtitle: "RBI NBFC-P2P Guidelines & Fair Lending Disclosures",
    content: (
      <>
        <p>
          <strong>Certificate of Registration:</strong> M/S SRS FINTECHLABS PVT. LTD. operates the P2P lending platform OxyLoans under Certificate of Registration dated Feb 06, 2019, issued by the Reserve Bank of India under Section 45 IA of the Reserve Bank of India Act, 1934.
        </p>
        <p>
          <strong>Escrow and credit risk:</strong> Lenders bear the risk of borrower default. All lender and borrower transactions move exclusively through RBI-mandated Escrow Accounts overseen by an independent Trustee. OxyLoans never directly holds or pools client deposits.
        </p>
        <p>
          <strong>Fair Interest &amp; Fee Transparency:</strong> Annual yields and borrowing APRs are clearly specified upfront. Review applicable charges and the repayment schedule before signing.
        </p>
      </>
    ),
  },
  fairpractices: {
    title: "Fair Practices Code",
    subtitle: "Ethical Standards, Non-Coercive Recovery, and Borrower Respect",
    content: (
      <>
        <p>
          <strong>Clear Loan Terms:</strong> Loan contracts are generated digitally via Aadhaar OTP e-Sign, explicitly disclosing loan amount, tenure, APR, EMI schedule, and charges.
        </p>
        <p>
          <strong>Dignified Recovery:</strong> OxyLoans strictly abides by the Reserve Bank of India Fair Practices Code. No harassment, abusive language, or unannounced personal visits.
        </p>
        <p>
          <strong>Data Confidentiality:</strong> All user financial records are encrypted with 256-bit SSL protocols in full compliance with the Information Technology Act.
        </p>
      </>
    ),
  },
  grievances: {
    title: "Grievances Redressal Mechanism",
    subtitle: "Customer Grievance Hierarchy & Ombudsman Access",
    content: (
      <>
        <p>
          <strong>Level 1 — Customer Support:</strong> Email: support@oxyloans.com | Tel: +91 40 4859 8788. Response timeframe: 48 business hours.
        </p>
        <p>
          <strong>Level 2 — Grievance Redressal Officer:</strong> Email: grievance@oxyloans.com | radhakrishna.t@oxyloans.com. Resolution timeframe: 7 business days.
        </p>
        <p>
          <strong>Level 3 — RBI Ombudsman:</strong> If your complaint remains unresolved past 30 days, you can lodge an appeal directly with the Reserve Bank of India Ombudsman via cms.rbi.org.in.
        </p>
      </>
    ),
  },
  rbi: {
    title: "RBI Directions (NBFC-P2P)",
    subtitle: "Master Directions — Non-Banking Financial Company - Peer to Peer Lending",
    content: (
      <>
        <p>
          OxyLoans strictly adheres to the Reserve Bank of India (NBFC-P2P) Directions, 2017 (as amended).
        </p>
        <p>
          <strong>Lender Cap:</strong> An individual lender may invest up to ₹50,00,000 across all P2P platforms, with certified Net Worth required for exposures exceeding ₹10,00,000.
        </p>
        <p>
          <strong>Borrower Cap:</strong> A borrower may borrow up to ₹10,00,000 across all P2P platforms with flexible repayment tenures from 1 to 36 months.
        </p>
      </>
    ),
  },
};

const PreviewHome = ({ setActiveDisclosureModal, disclosureOpen, heroVisual }) => {
  const { hash } = useLocation();
  const scrollProgress = useMotionValue(0);
  const trailProgress = useSpring(scrollProgress, { stiffness: 100, damping: 30, mass: 0.4 });
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [ceoModalOpen, setCeoModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const reduceMotion = usePreviewReducedMotion();
  const pageRef = useRef(null);
  const threeScrollRef = useRef(0);
  useScrollChoreography(pageRef, reduceMotion);

  const { scrollToTop } = useGsapLenisScroll({
    pageRef,
    reducedMotion: reduceMotion,
    modalOpen: ceoModalOpen || aboutModalOpen || disclosureOpen,
    scrollProgress,
    threeScrollRef,
    onScrolledChange: setShowBackToTop,
  });

  useLayoutEffect(() => {
    const fragment = hash.slice(1);
    if (!fragment) return;
    const section = document.getElementById(fragment);
    if (section && pageRef.current.contains(section)) {
      section.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={pageRef}
        className="oxy-preview-root"
        data-gsap-scroll={reduceMotion ? "false" : "true"}
      >
        {/* Top Reading Progress Bar */}
        <motion.div
          className="oxy-scroll-progress-bar"
          style={{ scaleX: scrollProgress, transformOrigin: "left" }}
        />

        <main id="oxy-preview-main" tabIndex={-1}>
          {!reduceMotion && (
            <svg
              className="oxy-scroll-thread"
              viewBox="0 0 20 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M10 0 Q0 75 10 150 T10 350 T10 550 T10 750 T10 1000"
                fill="none"
                stroke="currentColor"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: trailProgress }}
              />
            </svg>
          )}
          <section
            className="oxy-hero-section"
            data-preview-loop=""
            aria-labelledby="oxy-preview-headline"
          >
            <PreviewLightField />
            <PreviewWaves />
            <div className="oxy-film-haze" aria-hidden="true" />
            <div className="oxy-preview-container oxy-hero-grid">
              <div className="oxy-hero-left">
                <div className="oxy-film-campaign">
                  <span className="oxy-hero-campaign-tag">OUR NEW CAMPAIGNS</span>
                  <span className="oxy-hero-campaign-number">7000 CRORES P2P LOANS</span>
                </div>
                <HeroHeadline />
                <p className="oxy-hero-subtitle">
                  OxyLoans connects people who want to lend with people seeking a loan. Review a borrower’s request or explore an offer for your own needs.
                </p>
                <div className="oxy-film-hero-actions">
                  <Link className="oxy-film-action" to={publicPreviewHref("/lender")}>
                    Explore Lending <FaArrowRight aria-hidden="true" />
                  </Link>
                  <Link className="oxy-film-action" to={publicPreviewHref("/borrower")}>
                    Explore Borrowing <FaArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
              {heroVisual || <CinematicHeroScene scrollProgressRef={threeScrollRef} />}
            </div>
            <div className="oxy-preview-container oxy-film-disclosures">
              <Link to={publicPreviewHref("/transparency")}>Transparency and Disclosure <FaArrowRight aria-hidden="true" /></Link>
              <button id="fair-practices-code" type="button" onClick={() => setActiveDisclosureModal(disclosureDetails.fairpractices)}>Fair Practices Code <FaExternalLinkAlt aria-hidden="true" /></button>
              <Link to={publicPreviewHref("/grievance-redressal-mechanism")}>Grievance Redressal <FaArrowRight aria-hidden="true" /></Link>
              <Link to={publicPreviewHref("/rbi-directions")}>RBI Directions <FaArrowRight aria-hidden="true" /></Link>
            </div>
          </section>

          <PreviewMetrics reducedMotion={reduceMotion} />

          <PreviewGatewayCards />

          <section
            className="oxy-smart-move-section"
            data-preview-loop=""
            aria-labelledby="oxy-preview-smart"
          >
            <PreviewLightField />
            <PreviewWaves />
            <div className="oxy-preview-container">
              <div className="oxy-smart-move-grid" data-preview-reveal="">
                <div className="oxy-smart-move-left">
                  <h2 className="oxy-smart-move-title" id="oxy-preview-smart">
                    Smart <em>move.</em>
                  </h2>
                  <svg
                    className="oxy-smart-move-swoosh"
                    viewBox="0 0 140 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 14C37 4 92 3 137 10"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      pathLength="1"
                    />
                  </svg>
                </div>
                <div className="oxy-smart-move-right">
                  <div className="oxy-decision-path" aria-label="How a loan is agreed">
                    <span>Loan request</span><FaArrowRight aria-hidden="true" /><span>Review terms</span><FaArrowRight aria-hidden="true" /><span>Agreement</span>
                  </div>
                  <p>
                    <strong>See the terms before you decide.</strong>
                  </p>
                  <p>
                    Lenders can review borrower information and weigh the risk of missed payments. Borrowers can compare the rate, fees and repayment schedule before accepting an offer.
                  </p>
                  <nav className="oxy-trust-links" aria-label="Before you participate">
                    <Link to={publicPreviewHref("/know-your-fees")}>Fees and charges</Link>
                    <Link to={publicPreviewHref("/transparency")}>Risk disclosures</Link>
                    <Link to={publicPreviewHref("/privacy-policy")}>Data privacy</Link>
                  </nav>
                </div>
              </div>
            </div>
          </section>

          <PreviewLendingProcess reducedMotion={reduceMotion} />

          {/* ====================================================================
              7. QUICK LOANS SECTION (DUAL HORIZONTAL CARDS)
              ==================================================================== */}
          <section
            className="oxy-quick-loans-section"
            data-preview-loop=""
            id="quick-loans"
            aria-labelledby="oxy-quick-heading"
          >
            <div className="oxy-preview-container">
              <h2
                id="oxy-quick-heading"
                className="oxy-section-title-left"
                data-preview-reveal=""
              >
                Plan your <em>finances.</em>
              </h2>

              <div className="oxy-quick-grid">
                <div className="oxy-quick-card card-lavender" data-preview-reveal="">
                  <PreviewWaves />
                  <div className="oxy-quick-left">
                    <div className="oxy-quick-avatar">
                      <PeopleIcon aria-hidden="true" />
                    </div>
                    <div className="oxy-quick-body">
                      <h3>Plan your borrowing</h3>
                      <p>
                        Check whether you qualify, prepare your income documents and estimate a monthly instalment.
                      </p>
                      <Link className="oxy-planning-link" to={publicPreviewHref("/emicalculator")}> Estimate your EMI <FaArrowRight aria-hidden="true" /></Link>
                    </div>
                  </div>
                  <Link
                    to="/borrower_register"
                    className="oxy-circle-arrow-btn"
                    aria-label="Borrower Portal"
                  >
                    <FaArrowRight />
                  </Link>
                </div>

                <div className="oxy-quick-card card-mint" data-preview-reveal="">
                  <PreviewWaves />
                  <div className="oxy-quick-left">
                    <div className="oxy-quick-avatar">
                      <ShieldIcon aria-hidden="true" />
                    </div>
                    <div className="oxy-quick-body">
                      <h3>Plan your lending</h3>
                      <p>
                        Compare a loan request with your budget and explore how the proposed rate affects scheduled repayments.
                      </p>
                      <Link className="oxy-planning-link" to={publicPreviewHref("/know-your-earnings")}> Estimate repayments <FaArrowRight aria-hidden="true" /></Link>
                    </div>
                  </div>
                  <Link
                    to="/register"
                    className="oxy-circle-arrow-btn"
                    aria-label="Lender Portal"
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              8. KNOWLEDGE CENTER (FAQ ACCORDIONS)
              ==================================================================== */}
          <section
            className="oxy-knowledge-section"
            id="knowledge-center"
            aria-labelledby="oxy-knowledge-heading"
          >
            <div className="oxy-preview-container">
              <h2
                className="oxy-section-title-left"
                id="oxy-knowledge-heading"
                data-preview-reveal=""
              >
                Knowledge <em>center</em>
              </h2>
              <div className="oxy-faq-grid">
                <PreviewFAQGroup
                  category="lender"
                  title="Lender FAQ"
                  icon={FaUsers}
                  questions={lenderFaqs}
                />
                <PreviewFAQGroup
                  category="borrower"
                  title="Borrower FAQ"
                  icon={FaUserCheck}
                  questions={borrowerFaqs}
                />
              </div>
            </div>
          </section>

          {/* ====================================================================
              9. WORD FROM CEO & ABOUT SRS FINTECHLABS
              ==================================================================== */}
          <section
            className="oxy-leadership-section"
            id="about-us"
            aria-label="Leadership and company information"
          >
            <div className="oxy-preview-container">
              <div className="oxy-leadership-grid">
                <div className="oxy-preview-ceo-card" data-preview-reveal="">
                  <div className="oxy-leader-photo-frame">
                    <img
                      src={ceoPhoto}
                      alt="Mr. Radhakrishna Thatavarti"
                      className="oxy-leader-photo"
                      loading="lazy"
                      decoding="async"
                      width="620"
                      height="652"
                    />
                  </div>

                  <div className="oxy-leader-info">
                    <h3 className="oxy-leader-title">Word From CEO</h3>
                    <span className="oxy-leader-name">Mr. Radhakrishna Thatavarti</span>
                    <span className="oxy-film-leader-role">Founder &amp; Managing Director</span>
                    <p className="oxy-leader-desc">
                      A short note from our CEO about OxyLoans' vision for a transparent,
                      responsible and inclusive P2P lending ecosystem, and our continued commitment
                      to the trust of our lenders and borrowers.
                    </p>
                    <button
                      type="button"
                      className="oxy-text-cta-btn"
                      onClick={() => setCeoModalOpen(true)}
                    >
                      <span>Read More</span>
                      <FaArrowRight />
                    </button>
                  </div>
                </div>

                <div className="oxy-about-card" data-preview-reveal="">
                  <img
                    className="oxy-film-about-logo"
                    src={oxyLogoWhite}
                    width="1000"
                    height="256"
                    loading="lazy"
                    decoding="async"
                    alt=""
                  />
                  <h3 className="oxy-about-title">ABOUT SRS FINTECHLABS (OXYLOANS)</h3>
                  <p className="oxy-about-desc">
                    SRS Fintechlabs (OxyLoans) is a RBI-regulated P2P lending platform that connects
                    lenders and borrowers directly through a secure, transparent and
                    technology-driven marketplace.
                  </p>
                  <div>
                    <button
                      type="button"
                      className="oxy-text-cta-btn"
                      onClick={() => setAboutModalOpen(true)}
                    >
                      <span>Know More</span>
                      <FaArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================================================
              10. TESTIMONIALS / STORIES
              ==================================================================== */}
          <PreviewStories />

          {/* ====================================================================
              11. NEWSLETTER / OFFERS CALLOUT
              ==================================================================== */}
          <section
            className="oxy-newsletter-section"
            id="contact"
            data-preview-loop=""
            aria-labelledby="oxy-contact-heading"
          >
            <div className="oxy-preview-container">
              <div className="oxy-newsletter-bar" data-preview-reveal="">
                <PreviewLightField />
                <PreviewWaves />
                <div className="oxy-newsletter-left">
                  <div className="oxy-mail-badge">
                    <FaEnvelope />
                  </div>
                  <h2 className="oxy-newsletter-title" id="oxy-contact-heading">
                    Questions about <em>lending or borrowing?</em>
                  </h2>
                </div>

                <div className="oxy-contact-actions">
                  <Link className="oxy-film-action" to={publicPreviewHref("/contact-us")}>Contact support <FaArrowRight aria-hidden="true" /></Link>
                  <Link to={publicPreviewHref("/grievance-redressal-mechanism")}>Raise a grievance</Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ====================================================================
            12. COMPREHENSIVE LUXURY FOOTER
            ==================================================================== */}
        <footer className="oxy-footer" data-preview-reveal="">
          <div className="oxy-preview-container">
            <div className="oxy-footer-top">
              <div className="oxy-footer-brand">
                <img
                  src={oxyLogoWhite}
                  alt="OxyLoans"
                  loading="lazy"
                  decoding="async"
                  width="1000"
                  height="256"
                />
                <span className="oxy-footer-legal-name">SRS Fintechlabs (OxyLoans)</span>
              </div>

              <nav className="oxy-footer-nav" aria-label="Footer Links">
                <a href="#about-us" className="oxy-footer-link">
                  About Us
                </a>
                <Link to={publicPreviewHref("/lender")} className="oxy-footer-link">
                  For Lenders
                </Link>
                <Link to={publicPreviewHref("/borrower")} className="oxy-footer-link">
                  For Borrowers
                </Link>
                <a href="#knowledge-center" className="oxy-footer-link">
                  Knowledge Center
                </a>
                <Link to={publicPreviewHref("/contact-us")} className="oxy-footer-link">
                  Contact Us
                </Link>
              </nav>

              <div className="oxy-footer-socials">
                <a
                  href="https://www.linkedin.com/company/oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-social-icon"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://www.youtube.com/@oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-social-icon"
                  aria-label="YouTube"
                >
                  <FaYoutube />
                </a>
                <a
                  href="https://www.facebook.com/oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-social-icon"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.instagram.com/oxyloans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oxy-social-icon"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>

            <PublicDisclaimer />
            <div className="oxy-footer-bottom">
              <span id="oxy-footer-regulatory-label">Regulatory &amp; Disclosure</span>
              <nav
                className="oxy-footer-disclosures"
                aria-labelledby="oxy-footer-regulatory-label"
              >
                {[
                  ["RBI Directions", "/rbi-directions"],
                  ["Transparency and Disclosure", "/transparency"],
                  ["Grievance Redressal", "/grievance-redressal-mechanism"],
                  ["Privacy Policy", "/privacy-policy"],
                  ["Terms of Service", "/terms"],
                ].map(([label, path], index) => (
                  <React.Fragment key={path}>
                    {index > 0 && (
                      <span aria-hidden="true" style={{ opacity: 0.3 }}>
                        |
                      </span>
                    )}
                    <Link to={publicPreviewHref(path)} className="oxy-disclosure-link">
                      {label}
                    </Link>
                  </React.Fragment>
                ))}
              </nav>
            </div>
          </div>
        </footer>

        {/* CEO VISION MODAL */}
        <AnimatePresence>
          {ceoModalOpen && (
            <PreviewDialog label={"Word From CEO"} onDismiss={() => setCeoModalOpen(false)}>
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">Word From CEO</h4>
                  <small style={{ color: "var(--oxy-forest-mid)", fontWeight: 700 }}>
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
                  <a
                    href="mailto:radhakrishna.t@oxyloans.com"
                    style={{ color: "var(--oxy-forest-mid)" }}
                  >
                    radhakrishna.t@oxyloans.com
                  </a>
                  <br />
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/oxyradhakrishna"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--oxy-forest-mid)" }}
                  >
                    linkedin.com/in/oxyradhakrishna
                  </a>
                </p>
              </div>

              <button
                type="button"
                className="oxy-modal-btn-close"
                onClick={() => setCeoModalOpen(false)}
              >
                Close
              </button>
            </PreviewDialog>
          )}
        </AnimatePresence>

        {/* ABOUT SRS FINTECHLABS MODAL */}
        <AnimatePresence>
          {aboutModalOpen && (
            <PreviewDialog
              label={"About SRS Fintechlabs (OxyLoans)"}
              onDismiss={() => setAboutModalOpen(false)}
            >
              <div className="oxy-modal-header">
                <div>
                  <h4 className="oxy-modal-title">About SRS Fintechlabs (OxyLoans)</h4>
                  <small style={{ color: "var(--oxy-forest-mid)", fontWeight: 700 }}>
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
                  OxyLoans.com is a revolutionary FinTech platform encouraging Peer-to-Peer Lending
                  (P2PL) and Peer-to-Peer Investing (P2PI). We invite tax-paying individuals, NRIs,
                  and HNIs as lenders to earn attractive monthly yields by funding vetted borrowers
                  directly.
                </p>
                <p>
                  Our proprietary credit assessment technology evaluates alternative credit signals,
                  underwriting algorithms, and automated Aadhaar e-Sign agreement preparation for
                  smooth, transparent transactions.
                </p>
              </div>

              <button
                type="button"
                className="oxy-modal-btn-close"
                onClick={() => setAboutModalOpen(false)}
              >
                Close
              </button>
            </PreviewDialog>
          )}
        </AnimatePresence>

        {/* FLOATING BACK TO TOP BUTTON */}
        <button
          type="button"
          className={`oxy-back-to-top ${showBackToTop ? "is-visible" : ""}`}
          tabIndex={showBackToTop ? 0 : -1}
          aria-hidden={!showBackToTop}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <FaChevronUp />
        </button>
      </div>
    </MotionConfig>
  );
};

export default function LandingPreview({ heroVisual, homePath }) {
  const location = useLocation();
  const pageLocation = publicPageLocation(location);
  const [disclosure, setDisclosure] = useState(null);
  useEffect(() => {
    if (location.hash === "#fair-practices-code") setDisclosure(disclosureDetails.fairpractices);
  }, [location.hash, location.key]);
  const view = pageLocation?.pathname || "/";
  const params = new URLSearchParams(location.search);
  if (!pageLocation && ["world", "short", "mobile"].includes(params.get("film"))) {
    params.delete("film");
    return <Navigate replace to={{ pathname: previewV3Home, search: params.toString(), hash: location.hash }} />;
  }
  return (
    <>
      <div className="oxy-preview-root oxy-preview-chrome">
        <a
          className="oxy-film-skip"
          href="#oxy-preview-main"
          onClick={(event) => {
            if (!pageLocation) return;
            const heading = document.querySelector("#oxy-preview-main h1");
            if (heading) {
              event.preventDefault();
              heading.tabIndex = -1;
              heading.focus({ preventScroll: true });
              heading.scrollIntoView({ block: "start", behavior: "instant" });
            }
          }}
        >
          Skip to content
        </a>
        <PreviewFloatingHeader key={view} homePath={homePath} />
        <MotionConfig reducedMotion="user">
          <AnimatePresence>
            {disclosure && (
              <PreviewDialog label={disclosure.title} onDismiss={() => setDisclosure(null)}>
                <div className="oxy-modal-header">
                  <div>
                    <h4 className="oxy-modal-title">{disclosure.title}</h4>
                    <small style={{ color: "var(--oxy-forest-mid)", fontWeight: 700 }}>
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
                  className="oxy-modal-btn-close"
                  onClick={() => setDisclosure(null)}
                >
                  Close
                </button>
              </PreviewDialog>
            )}
          </AnimatePresence>
        </MotionConfig>
      </div>
      {pageLocation ? (
        <React.Suspense fallback={<p role="status">Loading page…</p>}>
          <PreviewPublicView location={pageLocation} />
        </React.Suspense>
      ) : (
        <PreviewHome
          heroVisual={heroVisual}
          setActiveDisclosureModal={setDisclosure}
          disclosureOpen={Boolean(disclosure)}
        />
      )}
    </>
  );
}
