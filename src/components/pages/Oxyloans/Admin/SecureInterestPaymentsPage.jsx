import React from "react";
import { Link } from "react-router-dom";
import { PageShell } from "./adminAIDashboardShared";
import SecureInterestPaymentsPanel from "./SecureInterestPaymentsPanel";

const SecureInterestPaymentsPage = () => (
  <PageShell
    title="Deal Interest Payouts"
    breadcrumb={<li className="breadcrumb-item active">Deal Interest Payouts</li>}
    actions={
      <Link to="/adminAIDashboard" className="btn btn-outline-secondary btn-sm">
        Control Panel
      </Link>
    }
  >
    <SecureInterestPaymentsPanel />
  </PageShell>
);

export default SecureInterestPaymentsPage;
