import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  secureInterestDetailsForDeal,
  secureInterestsApprovals,
} from "../../../HttpRequest/aiAdminApi";
import { PageShell } from "./adminAIDashboardShared";
import "./SecureInterestPaymentsPanel.css";

const money = (n) => {
  if (n == null || n === "") return "—";
  const v = Number(n);
  return Number.isFinite(v)
    ? v.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })
    : "—";
};

const num = (n) => {
  if (n == null || n === "") return "—";
  const v = Number(n);
  return Number.isFinite(v) ? v.toLocaleString("en-IN") : "—";
};

const freqClass = (f) => {
  const t = String(f || "").toUpperCase();
  if (t === "YEARLY") return "sip-badge sip-badge--yearly";
  if (t === "HALFLY" || t === "HALFYEARLY") return "sip-badge sip-badge--half";
  if (t === "QUARTELY" || t === "QUARTERLY") return "sip-badge sip-badge--quarter";
  if (t === "MONTHLY") return "sip-badge sip-badge--monthly";
  return "sip-badge";
};

const apiErrorMessage = (err, fallback) => {
  const data = err?.response?.data;
  if (!data) return err?.message || fallback;
  if (typeof data === "string") return data;
  return data.errorMessage || data.message || data.error || err?.message || fallback;
};

const getAdminUserId = () => sessionStorage.getItem("userId") || "";

const SecureInterestLendersPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const ctx = useMemo(() => {
    const fromState = location.state || {};
    let cached = {};
    try {
      cached = JSON.parse(sessionStorage.getItem("secureInterestLenderCtx") || "{}");
    } catch {
      cached = {};
    }
    return {
      dealId: Number(fromState.dealId || searchParams.get("dealId") || cached.dealId || 0),
      dealName: fromState.dealName || searchParams.get("dealName") || cached.dealName || "",
      paymentDate: fromState.paymentDate || searchParams.get("paymentDate") || cached.paymentDate || "",
      paymentFrequency:
        fromState.paymentFrequency || searchParams.get("paymentFrequency") || cached.paymentFrequency || "",
      dueDate: fromState.dueDate || cached.dueDate || "",
      actualPaymentDate: fromState.actualPaymentDate || cached.actualPaymentDate || "",
      currentValue: fromState.currentValue ?? cached.currentValue,
      totalAchievedValue: fromState.totalAchievedValue ?? cached.totalAchievedValue,
      withDrawlValue: fromState.withDrawlValue ?? cached.withDrawlValue,
      noOfLenders: fromState.noOfLenders ?? cached.noOfLenders,
      activeLendersCount: fromState.activeLendersCount ?? cached.activeLendersCount,
    };
  }, [location.state, searchParams]);

  const [dealInfo, setDealInfo] = useState({
    currentValue: ctx.currentValue,
    totalAchievedValue: ctx.totalAchievedValue,
    withDrawlValue: ctx.withDrawlValue,
    noOfLenders: ctx.noOfLenders,
    activeLendersCount: ctx.activeLendersCount,
    dealName: ctx.dealName,
    totalInterest: null,
  });
  const [lenderRows, setLenderRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approveBusy, setApproveBusy] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [reviewerName, setReviewerName] = useState("subbu");

  const showToast = (text) => {
    setToast(text);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(""), 3500);
  };

  const loadLenders = async () => {
    if (!ctx.dealId || !ctx.paymentDate) {
      setError("Payment date must be updated first. Go back and set payment date for this deal.");
      setLoading(false);
      setLenderRows([]);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await secureInterestDetailsForDeal({
        userId: getAdminUserId(),
        dealId: Number(ctx.dealId),
        paymentDate: ctx.paymentDate,
        status: "onhold",
        name: reviewerName || "subbu",
        totalAmount: 0,
      });
      const rows = res?.interestsApprovalDto || [];
      setLenderRows(rows);
      const activeFromRows = rows.filter((r) => {
        const cur = Number(r.currentParticipationAmount ?? r.participatedAmount ?? 0);
        return Number.isFinite(cur) && cur > 0;
      }).length;
      setDealInfo((prev) => ({
        ...prev,
        dealName: res?.dealName || res?.DealName || prev.dealName,
        currentValue: res?.currentValue ?? prev.currentValue,
        totalAchievedValue: res?.totalAchievedValue ?? prev.totalAchievedValue,
        withDrawlValue: res?.withDrawlValue ?? prev.withDrawlValue,
        noOfLenders: res?.noOfLenders ?? rows.length ?? prev.noOfLenders,
        activeLendersCount:
          res?.activeLendersCount ??
          (activeFromRows > 0 ? activeFromRows : rows.length) ??
          prev.activeLendersCount,
        totalInterest: res?.totalInterest ?? null,
      }));
      showToast(`${rows.length} lenders loaded`);
    } catch (err) {
      setLenderRows([]);
      setError(apiErrorMessage(err, "Could not load lenders."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    sessionStorage.setItem("secureInterestLenderCtx", JSON.stringify(ctx));
    loadLenders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx.dealId, ctx.paymentDate]);

  const generateSheet = async () => {
    if (!ctx.dealId || !ctx.paymentDate) {
      setError("Payment date missing. Update payment date before generating sheet.");
      return;
    }
    if (!lenderRows.length) {
      setError("Load lenders before generating sheet.");
      return;
    }
    setApproveBusy(true);
    setError("");
    try {
      const res = await secureInterestsApprovals({
        userId: getAdminUserId(),
        dealId: Number(ctx.dealId),
        paymentDate: ctx.paymentDate,
        status: "onhold",
        name: reviewerName || "subbu",
        checkAll: true,
        radhaSirApproved: String(reviewerName || "").toLowerCase() === "radha",
        interestsApprovalDto: lenderRows,
      });
      showToast(res?.fileName ? `Sheet generated: ${res.fileName}` : "Sheet generated successfully");
    } catch (err) {
      setError(apiErrorMessage(err, "Sheet generation failed."));
    } finally {
      setApproveBusy(false);
    }
  };

  const lenderTotal =
    dealInfo.totalInterest != null
      ? Number(dealInfo.totalInterest)
      : lenderRows.reduce((s, r) => s + (Number(r.interestAmount) || 0), 0);

  return (
    <PageShell
      title="Deal Lenders · Interest Sheet"
      breadcrumb={
        <>
          <li className="breadcrumb-item">
            <Link to="/adminSecureInterestPayments">Deal Interest Payouts</Link>
          </li>
          <li className="breadcrumb-item active">Deal #{ctx.dealId || "—"}</li>
        </>
      }
      actions={
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={() => navigate("/adminSecureInterestPayments")}
        >
          Back to deals
        </button>
      }
    >
      <div className="sip-page">
        <header className="sip-hero">
          <div>
            <p className="sip-hero-eyebrow">Deal Interest Payouts · Lenders</p>
            <h1 className="sip-hero-title">
              Deal #{ctx.dealId || "—"}
              {dealInfo.dealName || ctx.dealName ? ` · ${dealInfo.dealName || ctx.dealName}` : ""}
            </h1>
            <p className="sip-hero-sub">
              Payment date {ctx.actualPaymentDate || ctx.paymentDate || "—"}
              {ctx.paymentFrequency ? ` · ${ctx.paymentFrequency}` : ""}
            </p>
          </div>
          <div className="sip-hero-stats">
            <div className="sip-hero-stat">
              <span className="sip-hero-stat-label">Active</span>
              <span className="sip-hero-stat-value">{num(dealInfo.activeLendersCount)}</span>
            </div>
            <div className="sip-hero-stat">
              <span className="sip-hero-stat-label">Sheet rows</span>
              <span className="sip-hero-stat-value">{lenderRows.length}</span>
            </div>
            <div className="sip-hero-stat">
              <span className="sip-hero-stat-label">Interest</span>
              <span className="sip-hero-stat-value" style={{ fontSize: "1rem" }}>
                {money(lenderTotal)}
              </span>
            </div>
          </div>
        </header>

        <section className="sip-card">
          <div className="sip-card-head">
            <h2>Deal payment info</h2>
            <span className={freqClass(ctx.paymentFrequency)}>{ctx.paymentFrequency || "—"}</span>
          </div>

          <div className="sip-deal-metrics" style={{ padding: "0.95rem 1.1rem 0.35rem" }}>
            <div className="sip-metric sip-metric--run">
              <span>Running amount</span>
              <strong>{money(dealInfo.currentValue)}</strong>
            </div>
            <div className="sip-metric sip-metric--part">
              <span>Participated</span>
              <strong>{money(dealInfo.totalAchievedValue)}</strong>
            </div>
            <div className="sip-metric sip-metric--paid">
              <span>Paid principal</span>
              <strong>{money(dealInfo.withDrawlValue)}</strong>
            </div>
            <div className="sip-metric sip-metric--lenders">
              <span>Lenders</span>
              <strong>{num(dealInfo.activeLendersCount)} active</strong>
              <em>{num(dealInfo.noOfLenders)} total</em>
            </div>
          </div>

          <div className="sip-detail-bar sip-detail-bar--wrap">
            <div className="sip-date-chip">
              <span>Due</span>
              <strong>{ctx.dueDate || "—"}</strong>
            </div>
            <div className="sip-date-chip sip-date-chip--ok">
              <span>Actual / payment</span>
              <strong>{ctx.actualPaymentDate || ctx.paymentDate || "—"}</strong>
            </div>
            <label className="sip-field">
              <span>Reviewer</span>
              <select value={reviewerName} onChange={(e) => setReviewerName(e.target.value)}>
                <option value="subbu">subbu</option>
                <option value="radha">radha</option>
              </select>
            </label>
            <button type="button" className="sip-btn sip-btn--ghost" onClick={loadLenders} disabled={loading}>
              {loading ? "Loading…" : "Refresh lenders"}
            </button>
            <button
              type="button"
              className="sip-btn sip-btn--accent"
              onClick={generateSheet}
              disabled={approveBusy || !lenderRows.length}
            >
              {approveBusy ? "Generating…" : "Generate excel sheet"}
            </button>
          </div>
        </section>

        {error ? <div className="sip-error">{error}</div> : null}
        {toast ? <div className="sip-toast">{toast}</div> : null}

        <section className="sip-card sip-card--detail">
          <div className="sip-card-head">
            <h2>Lender interest breakup</h2>
            <span className="sip-card-meta">
              {lenderRows.length} rows · total interest {money(lenderTotal)}
            </span>
          </div>
          <div className="sip-table-wrap sip-table-wrap--tall">
            <table className="sip-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Lender</th>
                  <th>User ID</th>
                  <th>Participated</th>
                  <th>Current</th>
                  <th>ROI %</th>
                  <th>Interest</th>
                  <th>Days</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} className="sip-empty">
                      Loading lenders…
                    </td>
                  </tr>
                ) : lenderRows.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="sip-empty">
                      No lenders to show. Ensure payment date is updated, then refresh.
                    </td>
                  </tr>
                ) : (
                  lenderRows.map((row, idx) => (
                    <tr key={`${row.userId}-${idx}`}>
                      <td>{idx + 1}</td>
                      <td>{row.lenderName || "—"}</td>
                      <td>LR{row.userId}</td>
                      <td>{money(row.participatedAmount)}</td>
                      <td>{money(row.currentParticipationAmount ?? row.participatedAmount)}</td>
                      <td>{row.roi ?? row.rateOfInterest ?? "—"}</td>
                      <td>
                        <strong>{money(row.interestAmount)}</strong>
                      </td>
                      <td>{row.daysDifference ?? "—"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </PageShell>
  );
};

export default SecureInterestLendersPage;
