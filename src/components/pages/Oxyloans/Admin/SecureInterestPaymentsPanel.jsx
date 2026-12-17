import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchSecureDealLevelInterestPaymentsInfo,
  fetchSecureDealLastPaidLenders,
  secureUpdateInterestPaymentDate,
  secureUpdateInterestPaymentDatesBulk,
} from "../../../HttpRequest/aiAdminApi";
import "./SecureInterestPaymentsPanel.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const PAYMENT_TYPES = [
  { value: "", label: "All" },
  { value: "MONTHLY", label: "Monthly" },
  { value: "QUARTELY", label: "Quarterly" },
  { value: "HALFLY", label: "Half-yearly" },
  { value: "YEARLY", label: "Yearly" },
];

const SEARCH_CACHE_KEY = "secureInterestSearchCache";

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

const readSearchCache = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SEARCH_CACHE_KEY) || "null");
  } catch {
    return null;
  }
};

const SecureInterestPaymentsPanel = () => {
  const navigate = useNavigate();
  const now = new Date();
  const todayDay = now.getDate();
  const cached = readSearchCache();

  const [monthName, setMonthName] = useState(cached?.monthName || MONTHS[now.getMonth()]);
  const [year, setYear] = useState(cached?.year || String(now.getFullYear()));
  const [startDate, setStartDate] = useState(cached?.startDate ?? Math.max(1, todayDay - 2));
  const [endDate, setEndDate] = useState(cached?.endDate ?? Math.min(31, todayDay + 5));
  const [status, setStatus] = useState(cached?.status ?? "");
  const [paymentType, setPaymentType] = useState(cached?.paymentType ?? "");

  const [deals, setDeals] = useState(Array.isArray(cached?.deals) ? cached.deals : []);
  const [dateDrafts, setDateDrafts] = useState(cached?.dateDrafts || {});
  const [rowBusy, setRowBusy] = useState({});
  const [rowMsg, setRowMsg] = useState({});

  const [bulkDate, setBulkDate] = useState(cached?.bulkDate || "");
  const [bulkBusy, setBulkBusy] = useState(false);

  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(Boolean(cached?.searched));
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [paidModal, setPaidModal] = useState(null);
  const [paidRows, setPaidRows] = useState([]);
  const [paidBusy, setPaidBusy] = useState(false);
  const [paidError, setPaidError] = useState("");

  const showToast = (text) => {
    setToast(text);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(""), 3500);
  };

  const updatedCount = useMemo(
    () => deals.filter((d) => d._paymentDateSet || d.actualPaymentDate).length,
    [deals]
  );

  const persistSearch = (next) => {
    const payload = {
      monthName,
      year,
      startDate,
      endDate,
      status,
      paymentType,
      bulkDate,
      searched: true,
      deals,
      dateDrafts,
      ...next,
    };
    sessionStorage.setItem(SEARCH_CACHE_KEY, JSON.stringify(payload));
  };

  useEffect(() => {
    if (!deals.length && !searched) return;
    persistSearch({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deals, dateDrafts, monthName, year, startDate, endDate, status, paymentType, bulkDate, searched]);

  const loadDeals = async () => {
    setLoading(true);
    setError("");
    setToast("");
    setSearched(true);
    try {
      const data = await fetchSecureDealLevelInterestPaymentsInfo({
        monthName,
        year,
        status,
        startDate: Number(startDate) || 0,
        endDate: Number(endDate) || 0,
        paymentType,
      });
      const flat = (Array.isArray(data) ? data : []).flatMap((g) =>
        (g.dealLevelInterestPaymentsDto || []).map((d) => ({
          ...d,
          groupPaymentDate: g.paymentDate,
          groupStatus: g.status,
          _paymentDateSet: Boolean(d.actualPaymentDate),
          _setPaymentDate: d.actualPaymentDate || null,
        }))
      );
      setDeals(flat);
      const drafts = {};
      flat.forEach((d) => {
        drafts[d.dealId] = d.actualPaymentDate || d.paymentDate || d.groupPaymentDate || "";
      });
      setDateDrafts(drafts);
      setRowMsg({});
      const nextBulk = flat[0]?.paymentDate || bulkDate;
      if (flat[0]?.paymentDate) setBulkDate(flat[0].paymentDate);
      persistSearch({ deals: flat, dateDrafts: drafts, bulkDate: nextBulk, searched: true });
      showToast(`${flat.length} deals loaded`);
    } catch (err) {
      setDeals([]);
      setError(apiErrorMessage(err, "Could not load deals."));
    } finally {
      setLoading(false);
    }
  };

  const setDraft = (dealId, value) => {
    setDateDrafts((prev) => ({ ...prev, [dealId]: value }));
    setRowMsg((prev) => {
      const next = { ...prev };
      delete next[dealId];
      return next;
    });
  };

  const applyDateResult = (dealId, result) => {
    if (result?.status === "SUCCESS") {
      setDeals((prev) =>
        prev.map((d) =>
          d.dealId === dealId
            ? {
                ...d,
                actualPaymentDate: result.paymentDate,
                _paymentDateSet: true,
                _setPaymentDate: result.paymentDate,
                paymentFrequency: result.paymentFrequency || d.paymentFrequency,
              }
            : d
        )
      );
      setDateDrafts((prev) => ({ ...prev, [dealId]: result.paymentDate }));
      setRowMsg((prev) => ({
        ...prev,
        [dealId]: { type: "ok", text: result.message || "Payment date updated. Lenders is now available." },
      }));
      return true;
    }
    setRowMsg((prev) => ({
      ...prev,
      [dealId]: { type: "err", text: result?.message || "Payment date update blocked." },
    }));
    return false;
  };

  const updateOneDate = async (deal) => {
    const paymentDate = (dateDrafts[deal.dealId] || "").trim();
    if (!paymentDate) {
      setRowMsg((prev) => ({
        ...prev,
        [deal.dealId]: { type: "err", text: "Enter payment date (dd-MM-yyyy)." },
      }));
      return;
    }
    setRowBusy((prev) => ({ ...prev, [deal.dealId]: true }));
    setError("");
    try {
      const result = await secureUpdateInterestPaymentDate({
        dealId: deal.dealId,
        paymentDate,
        originalPaymentDate: deal.paymentDate || deal.groupPaymentDate || paymentDate,
      });
      applyDateResult(deal.dealId, result);
      if (result?.status === "SUCCESS") {
        showToast(`Deal #${deal.dealId} payment date set`);
      }
    } catch (err) {
      setRowMsg((prev) => ({
        ...prev,
        [deal.dealId]: { type: "err", text: apiErrorMessage(err, "Update failed.") },
      }));
    } finally {
      setRowBusy((prev) => ({ ...prev, [deal.dealId]: false }));
    }
  };

  const updateAllDates = async () => {
    const paymentDate = (bulkDate || "").trim();
    if (!paymentDate) {
      setError("Enter a payment date for all deals (dd-MM-yyyy).");
      return;
    }
    if (!deals.length) {
      setError("Search deals first.");
      return;
    }
    setBulkBusy(true);
    setError("");
    try {
      const result = await secureUpdateInterestPaymentDatesBulk({
        paymentDate,
        dealIds: deals.map((d) => d.dealId),
      });
      (result?.results || []).forEach((one) => {
        if (one?.dealId != null) applyDateResult(one.dealId, one);
      });
      showToast(result?.message || "Bulk update finished");
      if (result?.failedCount > 0 && result?.status !== "SUCCESS") {
        setError(result.message || "Some deals failed payment date update (already paid).");
      }
    } catch (err) {
      setError(apiErrorMessage(err, "Bulk update failed."));
    } finally {
      setBulkBusy(false);
    }
  };

  const openPaidLendersView = async (deal, type) => {
    const kind = String(type || "PRINCIPAL").toUpperCase();
    setPaidModal({
      dealId: deal.dealId,
      dealName: deal.dealName || deal.DealName || "",
      type: kind,
      title: kind === "INTEREST" ? "Last paid interest lenders" : "Last paid principal lenders",
    });
    setPaidRows([]);
    setPaidError("");
    setPaidBusy(true);
    try {
      const res = await fetchSecureDealLastPaidLenders(deal.dealId, kind);
      setPaidRows(res?.lenders || []);
      if (!res?.lenders?.length) {
        setPaidError(res?.message || "No paid lenders found for this deal.");
      }
    } catch (err) {
      setPaidError(apiErrorMessage(err, "Could not load paid lenders."));
    } finally {
      setPaidBusy(false);
    }
  };

  const closePaidModal = () => {
    setPaidModal(null);
    setPaidRows([]);
    setPaidError("");
  };

  const openLendersPage = (deal) => {
    const dateSet = deal._paymentDateSet || Boolean(deal.actualPaymentDate);
    const paymentDate = (deal._setPaymentDate || deal.actualPaymentDate || "").trim();
    if (!dateSet || !paymentDate) {
      const msg = "Update payment date first. Lenders opens only after date is saved.";
      setRowMsg((prev) => ({ ...prev, [deal.dealId]: { type: "err", text: msg } }));
      setError(msg);
      return;
    }
    persistSearch({});
    const ctx = {
      dealId: deal.dealId,
      dealName: deal.dealName || deal.DealName || "",
      paymentDate,
      actualPaymentDate: deal.actualPaymentDate || paymentDate,
      paymentFrequency: deal.paymentFrequency || "",
      dueDate: deal.paymentDate || deal.groupPaymentDate || "",
      currentValue: deal.currentValue,
      totalAchievedValue: deal.totalAchievedValue,
      withDrawlValue: deal.withDrawlValue,
      noOfLenders: deal.noOfLenders,
      activeLendersCount: deal.activeLendersCount,
      lastPrincipalPaidUsers: deal.lastPrincipalPaidUsers,
      lastPrincipalPaidDate: deal.lastPrincipalPaidDate,
      lastPrincipalPaidAmount: deal.lastPrincipalPaidAmount,
      lastPrincipalPaidCount: deal.lastPrincipalPaidCount,
    };
    sessionStorage.setItem("secureInterestLenderCtx", JSON.stringify(ctx));
    navigate(`/adminSecureInterestLenders?dealId=${deal.dealId}&paymentDate=${encodeURIComponent(paymentDate)}`, {
      state: ctx,
    });
  };

  return (
    <div className="sip-page">
      <header className="sip-hero">
        <div>
          <p className="sip-hero-eyebrow">Admin · Interest</p>
          <h1 className="sip-hero-title">Deal Interest Payouts</h1>
          {searched ? (
            <p className="sip-hero-sub">
              Showing {monthName} {year}, days {startDate}–{endDate}
              {paymentType ? ` · ${paymentType}` : ""}
            </p>
          ) : null}
        </div>
        <div className="sip-hero-stats">
          <div className="sip-hero-stat">
            <span className="sip-hero-stat-label">Deals</span>
            <span className="sip-hero-stat-value">{deals.length}</span>
          </div>
          <div className="sip-hero-stat">
            <span className="sip-hero-stat-label">Dates set</span>
            <span className="sip-hero-stat-value">{updatedCount}</span>
          </div>
        </div>
      </header>

      <section className="sip-filters">
        <label className="sip-field">
          <span>Month</span>
          <select value={monthName} onChange={(e) => setMonthName(e.target.value)}>
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className="sip-field sip-field--narrow">
          <span>Year</span>
          <input value={year} onChange={(e) => setYear(e.target.value)} />
        </label>
        <label className="sip-field sip-field--narrow">
          <span>From day</span>
          <input type="number" min={1} max={31} value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </label>
        <label className="sip-field sip-field--narrow">
          <span>To day</span>
          <input type="number" min={1} max={31} value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </label>
        <label className="sip-field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Pending</option>
            <option value="EXECUTED">Executed</option>
          </select>
        </label>
        <label className="sip-field">
          <span>Frequency</span>
          <select value={paymentType} onChange={(e) => setPaymentType(e.target.value)}>
            {PAYMENT_TYPES.map((t) => (
              <option key={t.value || "all"} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="sip-btn sip-btn--primary" onClick={loadDeals} disabled={loading}>
          {loading ? "Searching…" : "Show deals"}
        </button>
      </section>

      {deals.length > 0 ? (
        <section className="sip-bulk">
          <div className="sip-bulk-copy">
            <strong>Update all deals</strong>
            <span>Set one payment date for every deal in this list</span>
          </div>
          <label className="sip-field">
            <span>Payment date</span>
            <input value={bulkDate} onChange={(e) => setBulkDate(e.target.value)} placeholder="dd-MM-yyyy" />
          </label>
          <button type="button" className="sip-btn sip-btn--accent" onClick={updateAllDates} disabled={bulkBusy}>
            {bulkBusy ? "Updating…" : "Update all payment dates"}
          </button>
        </section>
      ) : null}

      {error ? <div className="sip-error">{error}</div> : null}
      {toast ? <div className="sip-toast">{toast}</div> : null}

      <section className="sip-card">
        <div className="sip-card-head">
          <h2>Deals in selected days</h2>
          <span className="sip-card-meta">
            {monthName} {year} · days {startDate}–{endDate}
          </span>
        </div>

        {loading ? (
          <div className="sip-empty">Loading deals…</div>
        ) : deals.length === 0 ? (
          <div className="sip-empty">
            {searched ? "No deals in this day range." : "Search month and day range to list deals."}
          </div>
        ) : (
          <div className="sip-deal-list">
            {deals.map((d) => {
              const msg = rowMsg[d.dealId];
              const busy = rowBusy[d.dealId];
              const dateSet = d._paymentDateSet || Boolean(d.actualPaymentDate);
              return (
                <article
                  key={`${d.dealId}-${d.paymentDate || d.groupPaymentDate}`}
                  className={`sip-deal-card ${dateSet ? "sip-deal-card--ready" : ""}`}
                >
                  <div className="sip-deal-card-top">
                    <div className="sip-deal-title-block">
                      <div className="sip-deal-id-row">
                        <span className="sip-deal-id">Deal #{d.dealId}</span>
                        <span className={freqClass(d.paymentFrequency)}>{d.paymentFrequency || "—"}</span>
                        {dateSet ? <span className="sip-pill sip-pill--ok">Ready for lenders</span> : (
                          <span className="sip-pill sip-pill--warn">Date pending</span>
                        )}
                      </div>
                      <div className="sip-deal-name">{d.dealName || d.DealName || "—"}</div>
                    </div>
                    <div className="sip-date-pair">
                      <div className="sip-date-chip">
                        <span>Due</span>
                        <strong>{d.paymentDate || d.groupPaymentDate || "—"}</strong>
                      </div>
                      <div className={`sip-date-chip ${d.actualPaymentDate ? "sip-date-chip--ok" : "sip-date-chip--wait"}`}>
                        <span>Actual</span>
                        <strong>{d.actualPaymentDate || "Not set"}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="sip-deal-metrics">
                    <div className="sip-metric sip-metric--run">
                      <span>Running amount</span>
                      <strong>{money(d.currentValue)}</strong>
                    </div>
                    <div className="sip-metric sip-metric--part">
                      <span>Participated</span>
                      <strong>{money(d.totalAchievedValue ?? d.participatedValue)}</strong>
                    </div>
                    <div className="sip-metric sip-metric--paid">
                      <span>Paid principal</span>
                      <strong>{money(d.withDrawlValue)}</strong>
                    </div>
                    <div className="sip-metric sip-metric--lenders">
                      <span>Lenders</span>
                      <strong>{num(d.activeLendersCount)} active</strong>
                      <em>{num(d.noOfLenders)} total</em>
                    </div>
                  </div>

                  <div className="sip-paid-row">
                    <div className={`sip-paid-card sip-paid-card--interest ${d.lastInterestPaidCount > 0 || d.lastInterestPaidAmount || d.lastPaymentDate ? "" : "sip-paid-card--empty"}`}>
                      <div className="sip-paid-card-head">
                        <strong>Last paid interest</strong>
                        {(d.lastInterestPaidDate || d.lastPaymentDate) ? (
                          <span className="sip-pill">{d.lastInterestPaidDate || d.lastPaymentDate}</span>
                        ) : null}
                      </div>
                      {d.lastInterestPaidCount > 0 || d.lastInterestPaidAmount || d.lastPaymentAmount ? (
                        <>
                          <div className="sip-principal-stats">
                            <span><b>{num(d.lastInterestPaidCount || 0)}</b> lenders</span>
                            <span><b>{money(d.lastInterestPaidAmount ?? d.lastPaymentAmount)}</b></span>
                          </div>
                          <button
                            type="button"
                            className="sip-btn sip-btn--ghost sip-btn--sm"
                            onClick={() => openPaidLendersView(d, "INTEREST")}
                          >
                            View lenders
                          </button>
                        </>
                      ) : (
                        <span>No interest paid yet</span>
                      )}
                    </div>

                    <div className={`sip-paid-card sip-paid-card--principal ${d.lastPrincipalPaidCount > 0 || d.lastPrincipalPaidAmount ? "" : "sip-paid-card--empty"}`}>
                      <div className="sip-paid-card-head">
                        <strong>Last paid principal</strong>
                        {d.lastPrincipalPaidDate ? <span className="sip-pill">{d.lastPrincipalPaidDate}</span> : null}
                      </div>
                      {d.lastPrincipalPaidCount > 0 || d.lastPrincipalPaidAmount ? (
                        <>
                          <div className="sip-principal-stats">
                            <span><b>{num(d.lastPrincipalPaidCount)}</b> lenders</span>
                            <span><b>{money(d.lastPrincipalPaidAmount)}</b></span>
                          </div>
                          <button
                            type="button"
                            className="sip-btn sip-btn--ghost sip-btn--sm"
                            onClick={() => openPaidLendersView(d, "PRINCIPAL")}
                          >
                            View lenders
                          </button>
                        </>
                      ) : (
                        <span>No principal paid yet</span>
                      )}
                    </div>
                  </div>

                  <div className="sip-deal-actions">
                    <label className="sip-field">
                      <span>Set payment date</span>
                      <input
                        className="sip-date-input"
                        value={dateDrafts[d.dealId] || ""}
                        onChange={(e) => setDraft(d.dealId, e.target.value)}
                        placeholder="dd-MM-yyyy"
                      />
                    </label>
                    <button
                      type="button"
                      className="sip-btn sip-btn--ghost"
                      disabled={busy}
                      onClick={() => updateOneDate(d)}
                    >
                      {busy ? "Saving…" : "Save date"}
                    </button>
                    {dateSet ? (
                      <button type="button" className="sip-btn sip-btn--primary" onClick={() => openLendersPage(d)}>
                        Open lenders →
                      </button>
                    ) : (
                      <span className="sip-hint">Save payment date to unlock lenders</span>
                    )}
                  </div>
                  {msg ? <div className={`sip-row-msg sip-row-msg--${msg.type}`}>{msg.text}</div> : null}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {paidModal ? (
        <div className="sip-modal-backdrop" onClick={closePaidModal} role="presentation">
          <div
            className="sip-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sip-modal-head">
              <div>
                <h3>{paidModal.title}</h3>
                <p>
                  Deal #{paidModal.dealId}
                  {paidModal.dealName ? ` · ${paidModal.dealName}` : ""}
                </p>
              </div>
              <button type="button" className="sip-btn sip-btn--ghost" onClick={closePaidModal}>
                Close
              </button>
            </div>
            {paidError ? <div className="sip-error">{paidError}</div> : null}
            <div className="sip-table-wrap sip-table-wrap--tall">
              <table className="sip-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Lender</th>
                    <th>User ID</th>
                    <th>Amount</th>
                    <th>Paid date</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {paidBusy ? (
                    <tr>
                      <td colSpan={6} className="sip-empty">
                        Loading paid lenders…
                      </td>
                    </tr>
                  ) : paidRows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="sip-empty">
                        No lenders to show.
                      </td>
                    </tr>
                  ) : (
                    paidRows.map((row, idx) => (
                      <tr key={`${row.userId}-${idx}`}>
                        <td>{idx + 1}</td>
                        <td>{row.lenderName || "—"}</td>
                        <td>LR{row.userId}</td>
                        <td>{money(row.amount)}</td>
                        <td>{row.paidDate || "—"}</td>
                        <td>{row.amountType || paidModal.type}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {!paidBusy && paidRows.length > 0 ? (
              <div className="sip-modal-foot">
                <span>{paidRows.length} lenders</span>
                <strong>
                  Total{" "}
                  {money(paidRows.reduce((s, r) => s + (Number(r.amount) || 0), 0))}
                </strong>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default SecureInterestPaymentsPanel;
