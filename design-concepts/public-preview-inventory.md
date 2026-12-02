# OxyLoans public preview inventory

The preview home is at `/landing-preview`. Public destination names below correspond to the existing `view` query parameter. Original registration, sign-in, account and transaction paths continue to use the application router.

| Page or section | Existing component | Treatment in this release |
| --- | --- | --- |
| Home | LandingPreview, OxyLoansHeroVisual, PreviewGatewayCards | Equal Explore Lending and Explore Borrowing actions. Both pathways use existing editorial photography. Campaign, orbital illustration, light field and silk layers remain. |
| About OxyLoans | LandingPreview, CEO and company dialogs | Existing founder portrait, company information and home section remain accessible. |
| Success Stories and Lender Testimonials | PreviewStories | Existing attributed borrower and lender stories retain their portraits and entrance reveal. Improved quote wrapping. |
| Proven Process | PreviewLendingProcess, previewProcessSteps | Role-specific explanations now emphasize decisions, agreements and repayment risk. Manual selections pause playback. |
| Knowledge Center | PreviewFAQGroup | Home answers distinguish verification, funding and borrower default. Links open the full audience-specific FAQ. |
| Lender | LenderPage, PreviewAudienceGuide | Editorial hero, registration and disclosure links, credit-risk notice, five selectable steps, portfolio field guide, linked resources and lender questions. Existing video, eligibility material and account entry points follow. |
| Borrower | BorrowerPage, PreviewAudienceGuide | Matching photographic hero, five selectable steps, calculator, fees, grievance and FAQ links. Existing application and supporting resources follow. |
| How It Works | HowItWorks | Wider introductory text area and wave backdrop. Existing process and registration actions remain. |
| FAQs, Lender FAQs and Borrower FAQs | FAQPage | One existing page with category query parameters. Wider hero, quieter background and category-control transitions. |
| Contact Us | ContactUs | Simplified masthead and emerald accents on contact panels. Existing form handlers retained. |
| Management Team | TeamManagement | Portraits take precedence over decorative hero artwork. Cards reveal gently in supporting browsers. |
| Advisory Board | AdvisoryBoard | Same editorial portrait treatment and restrained card entrances. |
| Blog index and article view | BlogPage, PreviewBlog | Cleaner index masthead and article-card reveals. Existing article selection, filtering and pagination retained. |
| Personal Loans | PersonalLoan | Layered line graphic in the product hero and restrained purpose-card motion. |
| SME Loans | SMELoan | Matching product hero and purpose-card treatment. |
| Business Loans | InternationalBusinessExpansion | Overview uses the product hero treatment and existing product links. |
| International Expansion Loans | InternationalBusinessExpansion | Product masthead uses a layered line graphic. |
| Motor Loans | MotorLoan | Product hero and purpose-card treatment; existing calculations retained. |
| Travel Loans | TravelLoan | Product hero and purpose-card treatment; existing calculations retained. |
| EMI Calculator | LoanEmiCalculator | Existing full-width masthead and calculator workspace retained. Linked directly from the borrower guide. |
| Loan Performance | LoanPerformance | Existing published table, filters, pagination and export retained. Linked from the lender portfolio guide. |
| Know Your Earnings | KnowYourEarnings | Existing earnings reference and shared full-width treatment retained. |
| Know Your Fees | KnowYourFees | Static document masthead. Linked directly from both audience guides. |
| Know Your Tax | KnowYourTax | Static document masthead with the existing reference content. |
| Latest EGM Notice | LatestEGMNotice | Quiet document background and static waves. |
| RBI Directions | RBIDirections | Static regulatory masthead. Linked prominently from the lender hero. |
| Transparency and Disclosure | TransparencyDisclosures | Static disclosure masthead. Linked from the borrower assessment resource. |
| Grievance Redressal | GrievanceRedressal | Static masthead and direct links from both guides. |
| Privacy Policy | PrivacyPolicy | Minimal decoration and static waves for reading. |
| Terms of Service | TermsPreview, TermsOfService | Full-width document title, static waves and readable text column. |

About, Knowledge Center and the two story categories have existing landing-page sections. The FAQ categories share a searchable screen. These destinations already support the requested journeys. No additional public route is needed for this release.

## Sources and boundaries

The guides use the existing How It Works, lender, borrower, fees, performance and FAQ pages. Photography comes from the existing lender and borrower eligibility assets. The portfolio guide describes fields rather than showing account data. The new credit-risk copy distinguishes escrow administration from borrower default. [RBI NBFC-P2P Directions](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=12934)

The design review does not establish independent approval of existing campaign figures, testimonials, rates or regulatory statements. Existing source pages contain promotional claims about yields and processing times. The Terms identify OxyLoans Marketplace Pvt. Ltd., while the site footer identifies SRS Fintechlabs Pvt. Ltd. These require the content owner's confirmation before publication.

## Files in this change

| File | Purpose |
| --- | --- |
| src/components/pages/LandingPreview/LandingPreview.jsx | Balanced hero links, risk and verification explanations. |
| src/components/pages/LandingPreview/PreviewGatewayCards.jsx | Photographic home pathways and information-page destinations. |
| src/components/pages/LandingPreview/PreviewAudienceGuide.jsx | Shared photographic introduction, five-step guides, audience resources, lender risk questions and illustrative portfolio. |
| src/components/pages/LandingPreview/PreviewAudienceGuide.css | Responsive guide and photography styles, focusable controls and reduced-motion treatment. |
| src/components/pages/LandingPreview/PreviewPublicView.jsx | Supplies the appropriate introduction to each audience page in the preview. |
| src/components/pages/LandingPreview/PreviewPublicView.css | Product, editorial, contact, FAQ and regulatory treatments. |
| src/components/pages/LandingPreview/previewProcessSteps.js | Revised explanations for each existing home hexagon. |
| src/components/pages/Static/LenderPage.jsx | Optional introduction slot with the original introduction as the default. |
| src/components/pages/Static/BorrowerPage.jsx | Matching optional introduction slot. |
| design-concepts/public-preview-inventory.md | Page inventory and change summary. |
