import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import ReactGA from "react-ga";
import { getUserId } from "../HttpRequest/afterlogin";
import "./LenderNewSidebar.css";

const SCROLL_STORAGE_KEY = "oxy_lns_scroll_top";

const LENDER_NAV_SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    tone: "indigo",
    items: [
      {
        key: "ai-dashboard",
        label: "AI Dashboard",
        icon: "fa-solid fa-brain",
        anim: "oxy-lns-anim-pulse",
        badge: "AI",
        to: (uid) => `/lenderAIDashboard/${uid}`,
        match: (path) => path.startsWith("/lenderAIDashboard"),
      },
      {
        key: "dashboard",
        label: "Dashboard",
        icon: "fa-solid fa-gauge",
        anim: "oxy-lns-anim-tilt",
        to: "/dashboard",
        match: (path) => path === "/dashboard",
      },
      {
        key: "transactions",
        label: "Transactions",
        icon: "fa-solid fa-arrow-right-arrow-left",
        anim: "oxy-lns-anim-slide",
        to: "/dashboardTransactions",
        match: (path) => path === "/dashboardTransactions",
      },
      {
        key: "profile",
        label: "Profile",
        icon: "fa-solid fa-user",
        anim: "oxy-lns-anim-bounce",
        to: "/profile",
        match: (path) => path === "/profile",
      },
    ],
  },
  {
    id: "investments",
    title: "Invest & Deals",
    tone: "blue",
    items: [
      {
        key: "OngoingDeals",
        label: "Ongoing Deals",
        icon: "fa-solid fa-chart-simple",
        anim: "oxy-lns-anim-bounce",
        children: [
          { label: "Today Deals", to: "/todaydeal" },
          { label: "Running Deals", to: "/regularRunningDeal" },
          { label: "Escrow Deals", to: "/regularEscrowDeals" },
        ],
        extraMatches: ["/regularPersonalDeal", "/viewCurrentDayDeals"],
      },
      {
        key: "MyDeals",
        label: "My Deals",
        icon: "fa-solid fa-clipboard-list",
        anim: "oxy-lns-anim-tilt",
        children: [
          { label: "Participated Deals", to: "/myRunningDeals" },
          { label: "Closed Deals", to: "/myclosedDeals" },
          { label: "Hold Amount", to: "/myholdamount" },
          { label: "Interest Earnings", to: "/myinterestEarning" },
          { label: "Month-wise Interest", to: "/Month-wise-interest" },
          { label: "High Value Deals", to: "/myhighvalueDeals" },
          { label: "Financial Reports", to: "/earningCertificate" },
        ],
        extraMatches: ["/mypartiallClosedDeal", "/loansStatement"],
      },
      {
        key: "P2PLoans",
        label: "P2P Loans",
        icon: "fa-solid fa-hand-holding-dollar",
        anim: "oxy-lns-anim-bounce",
        children: [
          { label: "Proximity Based Loans", to: "/proximityLoans" },
          { label: "My Loan Offers", to: "/offerGivenList" },
          { label: "Disburse Loans", to: "/disburseLoans" },
        ],
        extraMatches: [
          "/loanListings",
          "/rate-confirmation-variance",
          "/lender/borrower-profile",
          "/borrower-profile-view",
        ],
      },
    ],
  },
  {
    id: "wallet",
    title: "Wallet & Funds",
    tone: "emerald",
    items: [
      {
        key: "LoadYourWallet",
        label: "Load Your Wallet",
        icon: "fa-solid fa-qrcode",
        anim: "oxy-lns-anim-pulse",
        children: [
          { label: "QR Scanner", to: "/loadwaletThroughQr" },
          { label: "Virtual Account", to: "/loadwalletThroughVirtualAccount" },
        ],
      },
      {
        key: "WalletToWallet",
        label: "Wallet to Wallet",
        icon: "fa-solid fa-business-time",
        anim: "oxy-lns-anim-tilt",
        children: [
          { label: "Raise a Request", to: "/WalletToWallet" },
          { label: "View History", to: "/walletToWalletTransactionHistory" },
          { label: "Debit History", to: "/walletToWalletHistory" },
        ],
      },
      {
        key: "WithdrawFunds",
        label: "Withdraw Funds",
        icon: "fa-solid fa-wallet",
        anim: "oxy-lns-anim-tilt",
        children: [
          { label: "Raise a Request", to: "/withdrawdealfromDeal" },
          { label: "My Withdrawal History", to: "/MywithdrawalHistory" },
        ],
        extraMatches: ["/withdrawalFromWallet", "/withdrawdealFounds"],
      },
      {
        key: "WalletTrans",
        label: "Wallet Transactions",
        icon: "fa-solid fa-receipt",
        anim: "oxy-lns-anim-slide",
        children: [
          { label: "My Transactions", to: "/mytransactions" },
          { label: "Membership History", to: "/membershipHistory" },
        ],
      },
    ],
  },
  {
    id: "network-support",
    title: "Network & Support",
    tone: "violet",
    items: [
      {
        key: "MyNetwork",
        label: "My Network",
        icon: "fa-solid fa-network-wired",
        anim: "oxy-lns-anim-pulse",
        children: [
          { label: "Refer a Friend", to: "/referaFriend" },
          { label: "Referral Status", to: "/myreferalStatus" },
          { label: "My Contacts", to: "/lendercontacts" },
          { label: "My Earnings", to: "/myEarnings" },
        ],
        extraMatches: ["/lendercontacts1"],
      },
      {
        key: "HelpDesk",
        label: "Help Desk",
        icon: "fa-solid fa-headset",
        anim: "oxy-lns-anim-ring",
        children: [
          { label: "Write to Us", to: "/writetous" },
          { label: "Ticket History", to: "/ticketHistory" },
        ],
        extraMatches: ["/viewTicketHistory", "/emicalculator"],
      },
    ],
  },
];

const formatCurrency = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num)) return "₹0";
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
};

const isGroupMatchedByPath = (item, pathName) => {
  if (!item.children) return false;
  if (item.children.some((child) => child.to === pathName)) return true;
  if (
    item.extraMatches?.some(
      (prefix) => pathName === prefix || pathName.startsWith(prefix)
    )
  ) {
    return true;
  }
  return false;
};

const LenderNewSidebar = ({ onSwitchToClassic }) => {
  const { pathname, search } = useLocation();
  const userProfile = useSelector((state) => state?.counter?.userProfile);

  // Determine matched submenu key synchronously so initial render expands it without flicker
  const matchedGroupKey = useMemo(() => {
    for (const section of LENDER_NAV_SECTIONS) {
      for (const item of section.items) {
        if (isGroupMatchedByPath(item, pathname)) {
          return item.key;
        }
      }
    }
    return "";
  }, [pathname]);

  const [openGroupKey, setOpenGroupKey] = useState(() => matchedGroupKey);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isNameTruncated, setIsNameTruncated] = useState(false);
  const [isNameExpanded, setIsNameExpanded] = useState(false);
  const searchInputRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const nameRef = useRef(null);

  const userId = getUserId() || userProfile?.userId || "";
  const rawName = [userProfile?.firstName, userProfile?.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();
  const formattedName = rawName
    ? rawName
        .split(/\s+/)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ")
    : "Lender";
  const nameWords = formattedName.split(/\s+/).filter(Boolean);
  const initials =
    nameWords.length >= 2
      ? (nameWords[0][0] + nameWords[nameWords.length - 1][0]).toUpperCase()
      : formattedName.slice(0, 2).toUpperCase();
  const tierLabel =
    userProfile?.groupName === "OXYMARCH09" ||
    userProfile?.groupName === "OxyPremiuimLenders"
      ? "Oxy Founding"
      : "Lender";

  const availableWallet =
    (userProfile?.lenderWalletAmount || 0) -
    (userProfile?.holdAmountInDealParticipation || 0) -
    (userProfile?.equityAmount || 0);

  useEffect(() => {
    if (matchedGroupKey) {
      setOpenGroupKey(matchedGroupKey);
    }
  }, [matchedGroupKey]);

  // Restore saved sidebar scroll position across page route transitions so clicking never jumps to top
  useLayoutEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const saved = Number(sessionStorage.getItem(SCROLL_STORAGE_KEY));
    if (Number.isFinite(saved) && saved > 0) {
      el.scrollTop = saved;
    }
  }, [pathname]);

  const handleNavScroll = (e) => {
    sessionStorage.setItem(SCROLL_STORAGE_KEY, String(e.currentTarget.scrollTop));
  };

  // Detect whether the lender's full name overflows so long names reveal on hover/focus/tap
  useEffect(() => {
    const el = nameRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;

    const checkTruncation = () => {
      if (!isNameExpanded) {
        setIsNameTruncated(el.scrollWidth > el.clientWidth);
      }
    };

    checkTruncation();
    const ro = new ResizeObserver(checkTruncation);
    ro.observe(el);
    return () => ro.disconnect();
  }, [formattedName, isNameExpanded]);

  // Google Analytics pageview parity with existing SideBar.jsx
  useEffect(() => {
    ReactGA.pageview(pathname + search);
  }, [pathname, search]);

  // Support existing Header.jsx mini-sidebar hover-expand interaction
  useEffect(() => {
    const handleMouseOver = (e) => {
      const toggleBtn = document.querySelector("#toggle_btn");
      if (
        document.body.classList.contains("mini-sidebar") &&
        toggleBtn &&
        toggleBtn.offsetParent !== null
      ) {
        const insideSidebar = e.target.closest(".oxy-lender-sidebar");
        if (insideSidebar) {
          document.body.classList.add("expand-menu");
        } else {
          document.body.classList.remove("expand-menu");
        }
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.body.classList.remove("expand-menu");
    };
  }, []);

  // Track body.slide-nav state toggled by Header.jsx mobile menu button
  useEffect(() => {
    const syncSlideNav = () => {
      setIsMobileDrawerOpen(document.body.classList.contains("slide-nav"));
    };
    syncSlideNav();
    const observer = new MutationObserver(syncSlideNav);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const closeMobileDrawer = () => {
    document.body.classList.remove("slide-nav");
    setIsMobileDrawerOpen(false);
  };

  useEffect(() => {
    closeMobileDrawer();
  }, [pathname]);

  useEffect(() => {
    if (!isMobileDrawerOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMobileDrawer();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileDrawerOpen]);

  // Press "/" anywhere outside inputs to jump to quick filter
  useEffect(() => {
    const handleGlobalSlash = (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target?.tagName || "").toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        e.target?.isContentEditable
      ) {
        return;
      }
      if (searchInputRef.current && searchInputRef.current.offsetParent !== null) {
        e.preventDefault();
        searchInputRef.current.focus();
      }
    };
    document.addEventListener("keydown", handleGlobalSlash);
    return () => document.removeEventListener("keydown", handleGlobalSlash);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return LENDER_NAV_SECTIONS;

    return LENDER_NAV_SECTIONS.map((section) => {
      const matchedItems = section.items
        .map((item) => {
          const itemMatches = item.label.toLowerCase().includes(normalizedQuery);
          if (!item.children) {
            return itemMatches ? item : null;
          }
          const matchedChildren = item.children.filter((child) =>
            child.label.toLowerCase().includes(normalizedQuery)
          );
          if (itemMatches) {
            return item;
          }
          if (matchedChildren.length > 0) {
            return { ...item, children: matchedChildren };
          }
          return null;
        })
        .filter(Boolean);

      return { ...section, items: matchedItems };
    }).filter((section) => section.items.length > 0);
  }, [normalizedQuery]);

  const handleToggleGroup = (key, triggerEl) => {
    const willOpen = openGroupKey !== key;
    setOpenGroupKey(willOpen ? key : "");

    if (willOpen && triggerEl) {
      requestAnimationFrame(() => {
        const listItem = triggerEl.closest("li");
        listItem?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
  };

  const persistCurrentScroll = () => {
    if (scrollContainerRef.current) {
      sessionStorage.setItem(
        SCROLL_STORAGE_KEY,
        String(scrollContainerRef.current.scrollTop)
      );
    }
  };

  const handleNavLinkClick = () => {
    persistCurrentScroll();
    closeMobileDrawer();
  };

  const handleSignOut = () => {
    closeMobileDrawer();
    localStorage.clear();
    sessionStorage.clear();
  };

  return (
    <>
      {isMobileDrawerOpen && (
        <button
          type="button"
          className="oxy-lns-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMobileDrawer}
        />
      )}

      <aside
        className="sidebar oxy-lender-sidebar"
        id="sidebar"
        aria-label="Lender navigation"
      >
        <div className="oxy-lns-shell">
          {/* Mobile Drawer Header */}
          <div className="oxy-lns-mobile-header">
            <span className="oxy-lns-mobile-title">Lender Menu</span>
            <button
              type="button"
              className="oxy-lns-mobile-close"
              aria-label="Close navigation menu"
              onClick={closeMobileDrawer}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </div>

          {/* Compact Pinned Quick Filter */}
          <div className="oxy-lns-search-wrap">
            <div className="oxy-lns-search-box">
              <i
                className="fa-solid fa-magnifying-glass oxy-lns-search-icon"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                className="oxy-lns-search-input"
                placeholder="Quick find menu..."
                aria-label="Filter lender menu"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setSearchQuery("");
                    e.currentTarget.blur();
                  }
                }}
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="oxy-lns-search-clear"
                  aria-label="Clear menu filter"
                  onClick={() => setSearchQuery("")}
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              ) : (
                <kbd className="oxy-lns-kbd" aria-hidden="true">
                  /
                </kbd>
              )}
            </div>
          </div>

          {/* Scrollable Region: Compact Hero Wallet Card + All Categorized Links */}
          <nav
            ref={scrollContainerRef}
            className="oxy-lns-scroll"
            aria-label="Lender primary menu"
            onScroll={handleNavScroll}
          >
            {!normalizedQuery && (
              <div className="oxy-lns-profile-card">
                <div className="oxy-lns-profile-row">
                  <div className="oxy-lns-avatar" aria-hidden="true">
                    {initials}
                  </div>
                  <div className="oxy-lns-identity">
                    <div className="oxy-lns-name-row">
                      <span
                        ref={nameRef}
                        className={`oxy-lns-name ${
                          isNameTruncated ? "is-truncated" : ""
                        } ${isNameExpanded ? "is-expanded" : ""}`}
                        tabIndex={isNameTruncated ? 0 : undefined}
                      >
                        <span>{formattedName}</span>
                      </span>
                      {(isNameTruncated || isNameExpanded) && (
                        <button
                          type="button"
                          className="oxy-lns-name-expand"
                          aria-label={
                            isNameExpanded ? "Collapse full name" : "Show full name"
                          }
                          aria-expanded={isNameExpanded}
                          onClick={() => setIsNameExpanded((prev) => !prev)}
                        >
                          <i
                            className={`fa-solid ${
                              isNameExpanded ? "fa-chevron-up" : "fa-chevron-down"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    <div className="oxy-lns-id-row">
                      {userId ? (
                        <span className="oxy-lns-id-badge">
                          <span className="oxy-lns-status-dot" aria-hidden="true" />
                          LR {userId}
                        </span>
                      ) : null}
                      <span className="oxy-lns-tier-tag">{tierLabel}</span>
                    </div>
                  </div>
                </div>

                <div className="oxy-lns-wallet-strip">
                  <div className="oxy-lns-wallet-info">
                    <span className="oxy-lns-wallet-label">Wallet</span>
                    <span className="oxy-lns-wallet-value">
                      {formatCurrency(Math.max(0, availableWallet))}
                    </span>
                  </div>
                  <Link
                    to="/loadwaletThroughQr"
                    className="oxy-lns-add-funds-btn"
                    onClick={handleNavLinkClick}
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    <span>Add</span>
                  </Link>
                </div>
              </div>
            )}

            {filteredSections.length === 0 ? (
              <div className="oxy-lns-empty">
                <div>No menu items match &ldquo;{searchQuery}&rdquo;</div>
                <button
                  type="button"
                  className="oxy-lns-empty-reset"
                  onClick={() => setSearchQuery("")}
                >
                  Reset filter
                </button>
              </div>
            ) : (
              filteredSections.map((section) => (
                <div
                  className="oxy-lns-section"
                  data-tone={section.tone}
                  key={section.id}
                >
                  <div className="oxy-lns-section-header" aria-hidden="true">
                    <span className="oxy-lns-section-label">
                      {section.title}
                    </span>
                    <span className="oxy-lns-section-rule" />
                  </div>
                  <ul className="oxy-lns-list" role="list">
                    {section.items.map((item) => {
                      if (!item.children) {
                        const targetPath =
                          typeof item.to === "function"
                            ? item.to(userId)
                            : item.to;
                        const active = item.match
                          ? item.match(pathname)
                          : pathname === targetPath;

                        return (
                          <li key={item.key}>
                            <Link
                              to={targetPath}
                              className={`oxy-lns-item-trigger ${
                                active ? "is-active" : ""
                              }`}
                              aria-current={active ? "page" : undefined}
                              title={item.label}
                              onClick={handleNavLinkClick}
                            >
                              <span className="oxy-lns-icon-box">
                                <i
                                  className={`${item.icon} ${item.anim || ""}`}
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="oxy-lns-label">{item.label}</span>
                              {item.badge ? (
                                <span className="oxy-lns-badge">
                                  {item.badge}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        );
                      }

                      const groupActive = isGroupMatchedByPath(item, pathname);
                      const isExpanded =
                        Boolean(normalizedQuery) || openGroupKey === item.key;
                      const submenuId = `oxy-lns-sub-${item.key}`;

                      return (
                        <li key={item.key}>
                          <button
                            type="button"
                            className={`oxy-lns-item-trigger ${
                              groupActive ? "is-group-active" : ""
                            }`}
                            aria-expanded={isExpanded}
                            aria-controls={submenuId}
                            title={item.label}
                            onClick={(e) =>
                              handleToggleGroup(item.key, e.currentTarget)
                            }
                          >
                            <span className="oxy-lns-icon-box">
                              <i
                                className={`${item.icon} ${item.anim || ""}`}
                                aria-hidden="true"
                              />
                            </span>
                            <span className="oxy-lns-label">{item.label}</span>
                            <span
                              className="oxy-lns-chevron-pill"
                              aria-hidden="true"
                            >
                              <i className="fa-solid fa-chevron-right oxy-lns-chevron" />
                            </span>
                          </button>

                          {isExpanded && (
                            <ul
                              id={submenuId}
                              className="oxy-lns-submenu"
                              role="list"
                            >
                              {item.children.map((child) => {
                                const childActive = pathname === child.to;
                                return (
                                  <li key={child.to}>
                                    <Link
                                      to={child.to}
                                      className={`oxy-lns-sublink ${
                                        childActive ? "is-active" : ""
                                      }`}
                                      aria-current={
                                        childActive ? "page" : undefined
                                      }
                                      onClick={handleNavLinkClick}
                                    >
                                      <span
                                        className="oxy-lns-subdot"
                                        aria-hidden="true"
                                      />
                                      <span>{child.label}</span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </nav>

          {/* Compact Single-Row Sticky Footer */}
          <div className="oxy-lns-footer">
            {onSwitchToClassic && (
              <button
                type="button"
                className="oxy-lns-switch-btn"
                title="Switch back to Classic Sidebar"
                onClick={onSwitchToClassic}
              >
                <i
                  className="fa-solid fa-clock-rotate-left"
                  aria-hidden="true"
                />
                <span className="oxy-lns-switch-text">Classic</span>
              </button>
            )}

            <Link
              to="/"
              className="oxy-lns-signout-link"
              title="Sign Out"
              onClick={handleSignOut}
            >
              <i
                className="fa-solid fa-right-from-bracket"
                aria-hidden="true"
              />
              <span className="oxy-lns-signout-text">Sign Out</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default React.memo(LenderNewSidebar);
