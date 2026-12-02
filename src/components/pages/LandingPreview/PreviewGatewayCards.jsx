import PreviewAudienceIllustration from "./PreviewAudienceIllustration";
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { publicPreviewHref } from "./publicPreviewPaths";
import { usePreviewTilt } from "./useScrollChoreography";

import PreviewWaves from "./PreviewWaves";

const gateways = [
  {
    theme: "lender-theme", title: "For lenders", action: "Explore Lending", to: "/lender",
    description: "Review borrower requests and loan terms, then track repayments. A late payment or default can reduce what you receive.",
  },
  {
    theme: "borrower-theme", title: "For borrowers", action: "Explore Borrowing", to: "/borrower",
    description: "Explore eligibility, prepare a loan request and review offers from participating lenders.",
  },
];

function Gateway({ theme, title, action, to, description }) {
  const tilt = usePreviewTilt();
  return (
    <article className={`oxy-gateway-card ${theme}`} {...tilt} data-preview-reveal="">
      <PreviewWaves />
      <div className="oxy-gateway-info">
        <h2 className="oxy-gateway-title">{title}</h2>
        <p className="oxy-gateway-desc">{description}</p>
        <Link to={publicPreviewHref(to)} className="oxy-circle-arrow-btn">{action} <FaArrowRight aria-hidden="true" /></Link>
      </div>
      <PreviewAudienceIllustration lender={theme === "lender-theme"} />
    </article>
  );
}

export default function PreviewGatewayCards() {
  return (
    <section className="oxy-gateways-section" aria-label="Borrowing and lending" data-preview-loop="">
      <div className="oxy-preview-container">
        <div className="oxy-gateways-grid">{gateways.map(item => <Gateway key={item.to} {...item} />)}</div>
      </div>
    </section>
  );
}
