import React, { useState } from "react";
import sreekanth from "../../../assets/img/borrower/test_sreekanth.jpg";
import padmini from "../../../assets/img/lender/test_padmini.jpg";

// Already published in Static/BorrowerPage.jsx and Static/LenderPage.jsx respectively.
const stories = [
  {
    heading: "Success Stories", name: "Sreekanth Suram", role: "Borrower", photo: sreekanth, theme: "mint-quote",
    quote: "Thanks to OxyLoans for providing me the loan at the right time. The process of lending money is very fast and transparent.",
  },
  {
    heading: "Lender Testimonials", name: "Padmini Bollineni", role: "Lender", photo: padmini, theme: "lavender-quote",
    quote: "My journey with Oxyloans has been excellent. I refer Oxyloans to my friends to approach for seamless alternative investments with reliable returns and complete transparency.",
  },
];

export default function PreviewStories() {
  const [current, setCurrent] = useState(0);
  return (
    <section className="oxy-testimonials-section" id="testimonials" aria-label="Borrower and lender stories">
      <div className="oxy-preview-container oxy-story-picker" role="group" aria-label="Choose a customer story">
        {stories.map(({role}, index) => <button key={role} type="button" aria-pressed={current === index}
          aria-controls={"oxy-story-" + index} onClick={() => setCurrent(index)}>{role} story</button>)}
      </div>
      <div className="oxy-preview-container oxy-testimonials-grid">
        {stories.map(({ heading, name, role, photo, theme, quote }, index) => (
          <figure id={"oxy-story-" + index} data-selected={index === current} className={`oxy-quote-card ${theme}`} key={name} data-preview-reveal="">
            <h2 className="oxy-quote-card-header">{heading}</h2>
            <span className="oxy-quote-symbol" aria-hidden="true">“</span>
            <blockquote className="oxy-quote-text">{quote}</blockquote>
            <figcaption className="oxy-quote-author">
              <img src={photo} loading="lazy" decoding="async" width="44" height="44" alt="" />
              <span><strong>{name}</strong><small>{role}</small></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
