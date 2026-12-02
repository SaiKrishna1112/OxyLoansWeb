import PreviewAudienceIllustration from "./PreviewAudienceIllustration";
import lenderExcerpt from "./assets/lender-account-excerpt.webp";
import borrowerExcerpt from "./assets/borrower-account-excerpt.webp";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./PreviewAudienceGuide.css";

const lenderSteps = [
  ["Register", "Create a lender account to start your profile."],
  ["Verify your profile", "Complete the requested identity, bank and financial checks before participating."],
  ["Review requests", "Read the amount requested, borrower assessment and proposed repayment terms."],
  ["Decide and agree", "Choose whether to extend an offer. Review the rate, charges and agreement before committing funds."],
  ["Follow repayments", "Check the repayment schedule against receipts. Monitor overdue instalments as well as outstanding principal."],
];
const borrowerSteps = [
  ["Register", "Create a borrower account and enter your contact details."],
  ["Complete verification", "Provide the identity, bank and income information requested for your application."],
  ["Submit a request", "Specify the amount, purpose and proposed repayment period for lenders to review."],
  ["Consider offers", "Compare the rate, charges and instalments of any offers you receive. Funding depends on lender participation."],
  ["Complete the agreement", "Read and sign the agreed terms. Follow the disbursement and repayment schedule in your account."],
];

const lenderResources = [
  ["Borrower assessment", "What information informs a lending decision?", "/transparency"],
  ["Rates and charges", "Review applicable fees alongside the proposed loan terms.", "/know-your-fees"],
  ["Estimate repayments", "Model interest using an amount, annual rate and term of your choice.", "/know-your-earnings"],
  ["Portfolio performance", "Review published repayments and overdue loans.", "/loan-performance"],
  ["Grievance support", "Find the team and escalation process for a concern.", "/grievance-redressal-mechanism"],
];
const borrowerResources = [
  ["Loan terms", "Understand how a request becomes a loan agreement.", "/how-it-works"],
  ["Repayment planning", "Explore instalments for different amounts and tenures.", "/emicalculator"],
  ["Applicable charges", "Read the fee information before accepting an offer.", "/know-your-fees"],
  ["Grievance support", "Find help with an application or repayment concern.", "/grievance-redressal-mechanism"],
];
const portfolioFields = [
  ["Lending amount", "Principal committed across participating loans"],
  ["Outstanding principal", "Principal still to be repaid"],
  ["Interest received", "Interest actually collected"],
  ["Repayment status", "Scheduled instalments and received payments"],
  ["Overdue information", "Missed instalments and time outstanding"],
  ["Borrower distribution", "Participation across individual borrowers"],
];

const lenderQuestions = [
  ["Who decides which requests to fund?", "Lenders review the available requests and decide whether to make an offer to an individual borrower."],
  ["What information can I review?", "Review the requested amount, proposed rate, credit assessment and loan terms supplied for the request."],
  ["How is interest determined?", "Review the proposed rate in the offer and the rate recorded in the loan agreement. The agreed rate does not establish what will actually be collected."],
  ["Who bears the loss if repayments stop?", "The lender bears the credit risk. A borrower default can result in loss of principal and interest, even when transfers pass through escrow."],
  ["How do I check charges and repayments?", "Read the fee disclosure and agreement before lending. Compare the agreed repayment schedule with receipts in your lender account."],
];

function PortfolioGuide() {
  return <section className="oxy-guide-portfolio">
    <div><h2>Reading your portfolio</h2><p>Illustrative portfolio guide. These fields describe a lender’s view and contain no account data or performance figures.</p>
      <Link to="/loan-performance">View platform performance <FaArrowRight /></Link></div>
    <dl>{portfolioFields.map(([name, meaning]) => <div key={name}><dt>{name}</dt><dd>{meaning}</dd></div>)}</dl>
  </section>;
}

export default function PreviewAudienceGuide({ lender }) {
  const [current, setCurrent] = useState(0);
  const steps = lender ? lenderSteps : borrowerSteps;
  const resources = lender ? lenderResources : borrowerResources;
  const journey = lender ? "Lender journey" : "Borrower journey";
  return <>
    <section className="oxy-audience-hero">
      <div className="oxy-guide-intro">
        <h1>{lender ? "A closer look before you lend." : "Find your path to borrowing."}</h1>
        <p>{lender ? "Explore borrower requests, understand credit risk and decide which terms work for you." : "Prepare a loan request, compare available offers and understand what repayment means for you."}</p>
        <div className="oxy-guide-actions">
          <Link to={lender ? "/register" : "/borrower_register"}>{lender ? "Register as a lender" : "Register as a borrower"} <FaArrowRight /></Link>
          <Link to={lender ? "/rbi-directions" : "/how-it-works"}>{lender ? "Lending risks & disclosures" : "How borrowing works"}</Link>
        </div>
      </div>
      <PreviewAudienceIllustration lender={lender} />
    </section>
    <div className="oxy-guide-content">
      {lender && <aside className="oxy-guide-risk"><strong>Before you lend</strong><p>Borrowers can pay late or default. You can lose principal and interest. Escrow handles transfers and does not guarantee repayment.</p></aside>}
      <section aria-label={journey} className="oxy-guide-journey">
        <h2>{journey}</h2>
        <div className="oxy-guide-steps">{steps.map(([name], index) => <button type="button" key={name}
          aria-pressed={index === current} aria-controls="oxy-guide-step" onClick={() => setCurrent(index)}>
          <span>{String(index + 1).padStart(2, "0")}</span>{name}</button>)}</div>
        <div id="oxy-guide-step" aria-live="polite"><p key={current}>{steps[current][1]}</p></div>
      </section>
      <figure className="oxy-guide-account">
        <div><h2>{lender ? "Inside a borrower request" : "Inside a lending offer"}</h2>
          <figcaption>{lender ? "A lender can review the amount requested, term and credit assessment." : "A borrower can see a lender’s proposed amount and terms before opening an offer."} This example comes from the published platform walkthrough. Account details and figures are hidden.</figcaption>
          <Link to="/transparency">Read the disclosure <FaArrowRight aria-hidden="true" /></Link>
        </div>
        <img loading="lazy" src={lender ? lenderExcerpt : borrowerExcerpt} width={lender ? 744 : 361} height={lender ? 219 : 197} alt={lender ? "Borrower request with amount, duration, rate and credit assessment fields" : "Lending commitment with proposed amount, term and a View Loan Offer button"} />
      </figure>
      {lender && <PortfolioGuide />}
      <section className="oxy-guide-resources"><h2>{lender ? "Making a lending decision" : "Planning your application"}</h2>
        <div>{resources.map(([title, copy, path]) => <Link key={path} to={path}><h3>{title}</h3><p>{copy}</p><FaArrowRight aria-hidden="true" /></Link>)}</div>
        <Link className="oxy-guide-faq" to={"/faqs?category=" + (lender ? "lender" : "borrower")}>{lender ? "Read lender FAQs" : "Read borrower FAQs"} <FaArrowRight /></Link>
      </section>
      {lender && <section className="oxy-guide-questions"><h2>Questions before lending</h2>
        {lenderQuestions.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}
      </section>}
    </div>
  </>;
}
