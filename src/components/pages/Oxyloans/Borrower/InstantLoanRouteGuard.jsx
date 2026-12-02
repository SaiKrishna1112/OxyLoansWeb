import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Route guard for pages in Instant Loan flow.
 * Instant loan flow is currently disabled; redirects borrowers to standard dashboard.
 */
export const InstantLoanGuard = () => {
  return <Navigate to="/borrowerDashboard" replace />;
};

/**
 * Switch route for /borrowerDashboard:
 * Always renders the standard BorrowerDashboard while instant loan flow is disabled.
 */
export const BorrowerDashboardSwitch = ({
  standardElement,
}) => {
  return standardElement;
};

/**
 * Switch route for /borrowerProfile:
 * Always renders the standard BorrowerProfile while instant loan flow is disabled.
 */
export const BorrowerProfileSwitch = ({
  standardElement,
}) => {
  return standardElement;
};

/**
 * Guard for Instant Loan Profile:
 * Redirects to standard /borrowerProfile while instant loan flow is disabled.
 */
export const InstantLoanProfileGuard = () => {
  return <Navigate to="/borrowerProfile" replace />;
};

/**
 * Switch route for /borrowerLoansInitiated:
 * Always renders standard BorrowerLoansInitiated while instant loan flow is disabled.
 */
export const BorrowerLoansInitiatedSwitch = ({
  standardElement,
}) => {
  return standardElement;
};

export default InstantLoanGuard;
