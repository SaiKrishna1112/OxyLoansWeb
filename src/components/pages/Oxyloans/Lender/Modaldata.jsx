import { useEffect, useId, useRef } from "react";
import Table1 from "./Table1";
import "./Modaldata.css";

const DocumentBadgeIcon = () => (
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14 2.5H7.5C6.12 2.5 5 3.62 5 5V19C5 20.38 6.12 21.5 7.5 21.5H16.5C17.88 21.5 19 20.38 19 19V7.5L14 2.5Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 2.5V7.5H19"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.5H15.5M8.5 16H13.5M8.5 9H11"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const DownloadTrayIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 4V14.5M12 14.5L7.75 10.25M12 14.5L16.25 10.25"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.5 16.5V18.25C4.5 19.22 5.28 20 6.25 20H17.75C18.72 20 19.5 19.22 19.5 18.25V16.5"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const SKELETON_ROWS = [1, 2, 3, 4, 5, 6];

const StatementTableSkeleton = () => (
  <div className="ox-stmt-table-card ox-stmt-skeleton" aria-busy="true">
    <span className="ox-stmt-sr-only" role="status">
      Loading statement...
    </span>
    <div className="ox-stmt-skel-head" aria-hidden="true">
      <div className="ox-stmt-skel-head-cell">
        <span className="ox-stmt-skel-bar is-head-sm" />
      </div>
      <div className="ox-stmt-skel-head-cell">
        <span className="ox-stmt-skel-bar is-head-md" />
      </div>
      <div className="ox-stmt-skel-head-cell">
        <span className="ox-stmt-skel-bar is-head-md" />
      </div>
      <div className="ox-stmt-skel-head-cell">
        <span className="ox-stmt-skel-bar is-head-lg" />
      </div>
    </div>
    <div className="ox-stmt-skel-rows" aria-hidden="true">
      {SKELETON_ROWS.map((row) => (
        <div key={row} className="ox-stmt-skel-row">
          <div className="ox-stmt-skel-cell">
            <span className="ox-stmt-skel-bar is-sno" />
          </div>
          <div className="ox-stmt-skel-cell">
            <span className="ox-stmt-skel-bar is-date" />
          </div>
          <div className="ox-stmt-skel-cell">
            <span className="ox-stmt-skel-bar is-amount" />
          </div>
          <div className="ox-stmt-skel-cell">
            <span className="ox-stmt-skel-bar is-days" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

function Modaldata({ data, open, hidingStatement, loading }) {
  const dialogRef = useRef(null);
  const headingId = useId();

  const downloadLink = data?.downloadStatement || "";
  const statementDeal = data?.dealName || "Deal Statement";
  const isLoading = Boolean(loading) || !data;

  // Sync React open prop with native top-layer <dialog> modal state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback for browsers without HTMLDialogElement closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return undefined;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    hidingStatement?.();
  };

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      hidingStatement?.();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="ox-stmt-dialog"
      aria-labelledby={headingId}
      closedby="any"
      onClose={handleClose}
    >
      <header className="ox-stmt-header">
        <div className="ox-stmt-title-group">
          <span className="ox-stmt-doc-badge" aria-hidden="true">
            <DocumentBadgeIcon />
          </span>
          {isLoading && !data?.dealName ? (
            <span
              className="ox-stmt-skel-bar is-title"
              aria-label="Loading deal name"
            />
          ) : (
            <span className="ox-stmt-deal-name" title={statementDeal}>
              {statementDeal}
            </span>
          )}
        </div>

        <div className="ox-stmt-header-actions">
          <span className="ox-stmt-header-divider" aria-hidden="true" />
          {downloadLink ? (
            <a
              href={downloadLink}
              className="ox-stmt-download-btn"
              download
            >
              <DownloadTrayIcon />
              <span>Download</span>
            </a>
          ) : (
            <button
              type="button"
              className="ox-stmt-download-btn"
              disabled
              aria-disabled="true"
            >
              <DownloadTrayIcon />
              <span>Download</span>
            </button>
          )}

          <button
            type="button"
            className="ox-stmt-close-btn"
            aria-label="Close statement modal"
            onClick={requestClose}
          >
            <CloseIcon />
          </button>
        </div>
      </header>

      <div className="ox-stmt-body">
        <div className="ox-stmt-body-wave" aria-hidden="true" />

        <div className="ox-stmt-section-head">
          <span className="ox-stmt-accent-bar" aria-hidden="true" />
          <h1 id={headingId} className="ox-stmt-heading">
            Statement
          </h1>
        </div>

        {isLoading ? <StatementTableSkeleton /> : <Table1 data={data} />}
      </div>
    </dialog>
  );
}

export default Modaldata;
