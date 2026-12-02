import React from "react";
import { FaUsers, FaUserCheck } from "react-icons/fa";
import glassArtwork from "./media/hero-glass.webp";
import logo from "../../../assets/img/oxylogodashboard.png";
import "./OxyLoansHeroVisual.css";
import { usePreviewTilt } from "./useScrollChoreography";

export default function OxyLoansHeroVisual() {
  const tilt = usePreviewTilt();
  return (
    <div className="oxy-hero-visual-stage" {...tilt} role="img" aria-label="OxyLoans P2P Lending connects lenders and borrowers in a glowing green orbit.">
      <div className="oxy-hero-visual-scene" aria-hidden="true">
        <svg className="oxy-hero-visual-glass" viewBox="0 0 480 320">
          <image href={glassArtwork} width="480" height="320" />
          <path className="oxy-frame-trace" d="M16 189 C4 105 148 42 288 31 S475 74 465 135 C448 220 303 293 155 290 S22 253 16 189Z" pathLength="100" fill="none" />
          <foreignObject width="480" height="320">
            <div className="oxy-hero-visual-ribbon"><span><i /></span></div>
          </foreignObject>
        </svg>
        <div className="oxy-hero-visual-tag oxy-hero-visual-lenders"><FaUsers /><strong>Lenders</strong></div>
        <div className="oxy-hero-visual-brand">
          <svg viewBox="0 0 210 58" aria-hidden="true"><image href={logo} width="210" height="58" /></svg>
          <strong>P2P LENDING</strong>
        </div>
        <div className="oxy-hero-visual-tag oxy-hero-visual-borrowers"><FaUserCheck /><strong>Borrowers</strong></div>
      </div>
    </div>
  );
}
