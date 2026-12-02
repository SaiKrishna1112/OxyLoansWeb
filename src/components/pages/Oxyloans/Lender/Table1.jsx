import React, { useId, useMemo, useState } from "react";

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

/**
 * Parse DD/MM/YYYY, DD-MM-YYYY, or ISO date strings into UTC timestamps for accurate chronological sorting.
 */
function parseStatementDate(value) {
  if (!value) return Number.NEGATIVE_INFINITY;
  const text = String(value).trim();
  const dmyMatch = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(text);
  if (dmyMatch) {
    const [, dd, mm, yyyy] = dmyMatch;
    return Date.UTC(Number(yyyy), Number(mm) - 1, Number(dd));
  }
  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? Number.NEGATIVE_INFINITY : parsed;
}

const COLUMNS = [
  { key: "so", label: "S no", type: "number" },
  { key: "date", label: "Date", type: "date" },
  { key: "amount", label: "Amount", type: "number" },
  { key: "noOfDays", label: "No Of Days", type: "number" },
];

const SortChevrons = () => (
  <svg
    className="ox-stmt-sort-icon"
    viewBox="0 0 12 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      className="chev-up"
      d="M3 6.25L6 3.25L9 6.25"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      className="chev-down"
      d="M3 9.75L6 12.75L9 9.75"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Table1 = ({ data }) => {
  const captionId = useId();
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [statusMessage, setStatusMessage] = useState("");

  const rows = useMemo(() => {
    const list = Array.isArray(data?.lenderReturns) ? data.lenderReturns : [];
    return list.map((item, index) => {
      const hasAmount =
        item.amountReturned !== null &&
        item.amountReturned !== undefined &&
        item.amountReturned !== "";
      const rawAmount = hasAmount ? Number(item.amountReturned) : null;
      const formattedAmount =
        rawAmount !== null && !Number.isNaN(rawAmount)
          ? rawAmount.toLocaleString("en-IN")
          : "—";

      const rawDays =
        item.noOfDays !== null && item.noOfDays !== undefined && item.noOfDays !== ""
          ? Number(item.noOfDays)
          : null;

      return {
        key: `${index}-${item.returnedDate ?? ""}-${item.amountReturned ?? ""}`,
        so: index + 1,
        date: item.returnedDate ?? "—",
        dateTimestamp: parseStatementDate(item.returnedDate),
        amountFormatted: formattedAmount,
        amountRaw: rawAmount !== null && !Number.isNaN(rawAmount) ? rawAmount : Number.NEGATIVE_INFINITY,
        noOfDays: rawDays !== null && !Number.isNaN(rawDays) ? rawDays : "—",
        noOfDaysRaw: rawDays !== null && !Number.isNaN(rawDays) ? rawDays : Number.NEGATIVE_INFINITY,
      };
    });
  }, [data]);

  const sortedRows = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) {
      return rows;
    }

    const factor = sortConfig.direction === "ascending" ? 1 : -1;
    const copy = [...rows];

    copy.sort((a, b) => {
      let comparison = 0;
      switch (sortConfig.key) {
        case "so":
          comparison = a.so - b.so;
          break;
        case "date":
          if (a.dateTimestamp !== b.dateTimestamp) {
            comparison = a.dateTimestamp - b.dateTimestamp;
          } else {
            comparison = collator.compare(String(a.date), String(b.date));
          }
          break;
        case "amount":
          comparison = a.amountRaw - b.amountRaw;
          break;
        case "noOfDays":
          comparison = a.noOfDaysRaw - b.noOfDaysRaw;
          break;
        default:
          comparison = 0;
      }
      return factor * comparison;
    });

    return copy;
  }, [rows, sortConfig]);

  const handleSort = (column) => {
    const nextDirection =
      sortConfig.key === column.key && sortConfig.direction === "ascending"
        ? "descending"
        : "ascending";

    setSortConfig({ key: column.key, direction: nextDirection });
    setStatusMessage(`Sorted by ${column.label}, ${nextDirection}, ${sortedRows.length} rows`);
  };

  if (rows.length === 0) {
    return (
      <div className="ox-stmt-state-box">
        <span>No statement entries available for this deal.</span>
      </div>
    );
  }

  return (
    <div className="ox-stmt-table-card">
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="ox-stmt-table-scroll"
      >
        <table className="ox-stmt-table">
          <caption id={captionId} className="ox-stmt-sr-only">
            {data?.dealName ? `${data.dealName} payout statement` : "Deal payout statement"}
          </caption>
          <thead>
            <tr>
              {COLUMNS.map((col) => {
                const isSorted = sortConfig.key === col.key;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    data-type={col.type}
                    aria-sort={isSorted ? sortConfig.direction : undefined}
                  >
                    <button
                      type="button"
                      className="ox-stmt-sort-btn"
                      aria-description="Sortable"
                      onClick={() => handleSort(col)}
                    >
                      <span>{col.label}</span>
                      <SortChevrons />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr key={row.key}>
                <td data-value={row.so}>{row.so}</td>
                <td data-value={row.dateTimestamp}>{row.date}</td>
                <td data-value={row.amountRaw}>
                  <span className="ox-stmt-amount-pill">{row.amountFormatted}</span>
                </td>
                <td data-value={row.noOfDaysRaw}>{row.noOfDays}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div role="status" className="ox-stmt-sr-only">
        {statusMessage}
      </div>
    </div>
  );
};

export default Table1;
