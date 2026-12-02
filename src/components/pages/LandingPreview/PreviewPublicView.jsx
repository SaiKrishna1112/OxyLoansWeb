import React, { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Link, matchRoutes, renderMatches, useLocation, useNavigationType,
  UNSAFE_LocationContext as LocationContext,
  UNSAFE_NavigationContext as NavigationContext,
} from "react-router-dom";
import { createPortal } from "react-dom";
import PreviewAudienceGuide from "./PreviewAudienceGuide";
import PreviewWaves from "./PreviewWaves";
import LandingHeader, { EmbeddedPublicNavigation } from "../../Header/LandingHeader";
import LandingFooter from "../../Footer/LandingFooter";
import AdvisoryBoard from "../Static/AdvisoryBoard";
import BlogPage from "../Static/BlogPage";
import BorrowerPage from "../Static/BorrowerPage";
import ContactUs from "../Static/ContactUs";
import FAQPage from "../Static/FAQPage";
import GrievanceRedressal from "../Static/GrievanceRedressal";
import HowItWorks from "../Static/HowItWorks";
import InternationalBusinessExpansion from "../Static/InternationalBusinessExpansion";
import KnowYourEarnings from "../Static/KnowYourEarnings";
import KnowYourFees from "../Static/KnowYourFees";
import KnowYourTax from "../Static/KnowYourTax";
import LatestEGMNotice from "../Static/LatestEGMNotice";
import LenderPage from "../Static/LenderPage";
import LoanEmiCalculator from "../Static/LoanEmiCalculator";
import LoanPerformance from "../Static/LoanPerformance";
import MotorLoan from "../Static/MotorLoan";
import PersonalLoan from "../Static/PersonalLoan";
import PrivacyPolicy from "../Static/PrivacyPolicy";
import RBIDirections from "../Static/RBIDirections";
import SMELoan from "../Static/SMELoan";
import TeamManagement from "../Static/TeamManagement";
import TermsOfService from "../Static/TermsOfService";
import TransparencyDisclosures from "../Static/TransparencyDisclosures";
import TravelLoan from "../Static/TravelLoan";
import { previewHome, publicPreviewHref, publicPreviewPages } from "./publicPreviewPaths";
import "./PreviewPublicView.css";

function PreviewBlog() {
  const { search } = useLocation();
  const navigationType = useNavigationType();
  const previousSearch = useRef(search);
  const [revision, setRevision] = useState(0);

  // The original blog reads filters on mount. Restore them on Back/Forward
  // while keeping the search field and its caret in place during typing.
  useLayoutEffect(() => {
    const changed = previousSearch.current !== search;
    previousSearch.current = search;
    if (changed && navigationType === "POP") setRevision(value => value + 1);
  }, [search, navigationType]);

  return <BlogPage key={revision} />;
}

function TermsPreview() {
  return (
    <div className="oxy-public-terms-page">
      <LandingHeader standalone showProgressBar={false} showSocialDock={false} />
      <main className="oxy-public-terms"><TermsOfService showHeader={false} embedded /></main>
      <LandingFooter />
    </div>
  );
}

const screens = {
  AdvisoryBoard, BlogPage: PreviewBlog, BorrowerPage, ContactUs,
  FAQPage, GrievanceRedressal, HowItWorks, InternationalBusinessExpansion,
  KnowYourEarnings, KnowYourFees, KnowYourTax, LatestEGMNotice,
  LenderPage, LoanEmiCalculator, LoanPerformance, MotorLoan,
  PersonalLoan, PrivacyPolicy, RBIDirections, SMELoan,
  TeamManagement, TermsPreview, TransparencyDisclosures, TravelLoan,
};

const pages = publicPreviewPages.map(({ path, screen, art }) => {
  const Page = screens[screen];
  let element = Page === ContactUs ? <ContactUs showTollFree /> : <Page />;
  if (Page === FAQPage) element = <FAQPage defaultCategory="all" />;
  if (Page === LenderPage || Page === BorrowerPage) {
    element = <Page introduction={<PreviewAudienceGuide lender={Page === LenderPage} />} />;
  }
  return { path, art, element };
});

export default function PreviewPublicView({ location }) {
  const outer = useContext(NavigationContext);
  const navigationType = useNavigationType();
  const page = useRef(null);
  const [calculatorHost, setCalculatorHost] = useState(null);
  const [waveHost, setWaveHost] = useState(null);

  useLayoutEffect(() => {
    const heading = page.current?.querySelector("h1");
    if (!heading) { setWaveHost(null); return; }
    const host = heading.closest('section[class$="-hero"], .oxy-faq-hero-v2, .oxy-team-hero-header, .oxy-advisory-hero') || heading;
    const root = page.current;
    const updateWidth = () => root.style.setProperty("--public-page-width", root.clientWidth + "px");
    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(root);
    setWaveHost(host);
    setCalculatorHost(root.querySelector(".oxy-earnings-form, .oxy-emi-hero-container"));
    host.classList.add("oxy-public-wave-host");
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
      host.toggleAttribute("data-wave-visible", entry.isIntersecting);
    });
    if (observer) observer.observe(host);
    return () => {
      resizeObserver.disconnect();
      observer?.disconnect();
      host.classList.remove("oxy-public-wave-host");
      host.removeAttribute("data-wave-visible");
    };
  }, [location.pathname]);

  useEffect(() => {
    const heading = page.current?.querySelector("h1")?.textContent.trim();
    if (!heading) return;
    const previousTitle = document.title;
    const title = heading + " | OxyLoans";
    document.title = title;
    return () => { if (document.title === title) document.title = previousTitle; };
  }, [location.pathname]);

  // Scope React Router v6's location and link writer to the existing public page.
  // Its own Links, useSearchParams, and useNavigate continue to share browser history.
  const navigation = useMemo(() => {
    const history = outer.navigator;
    return { ...outer, navigator: {
      createHref: to => history.createHref(publicPreviewHref(to)),
      push: (to, state, options) => history.push(publicPreviewHref(to), state, options),
      replace: (to, state, options) => history.replace(publicPreviewHref(to), state, options),
      go: delta => history.go(delta),
    } };
  }, [outer]);
  const matches = matchRoutes(pages, location);
  if (!matches) {
    return (
      <main id="oxy-preview-main" className="oxy-public-preview oxy-public-missing">
        <h1>Page unavailable</h1>
        <Link to={previewHome}>Return to OxyLoans</Link>
      </main>
    );
  }
  const { route } = matches[matches.length - 1];
  return (
    <div ref={page} id="oxy-preview-main" className="oxy-public-preview" data-art={route.art} data-view={route.path.slice(1)}>
      {waveHost && createPortal(<PreviewWaves />, waveHost)}
      <NavigationContext.Provider value={navigation}>
        <LocationContext.Provider value={{ location, navigationType }}>
          <React.Fragment key={location.pathname}>
            <EmbeddedPublicNavigation.Provider value={true}>
              {renderMatches(matches)}
              {["/know-your-earnings", "/emicalculator"].includes(route.path) && calculatorHost &&
                createPortal(<p className="oxy-calculator-note">{route.path === "/know-your-earnings"
                  ? "Illustration using simple interest on the original principal. Actual receipts depend on fees, the repayment schedule and borrower default."
                  : "Estimate your instalments with an amount, annual rate and term. Your offer and applicable fees determine the final cost."}</p>, calculatorHost)}
            </EmbeddedPublicNavigation.Provider>
          </React.Fragment>
        </LocationContext.Provider>
      </NavigationContext.Provider>
    </div>
  );
}
