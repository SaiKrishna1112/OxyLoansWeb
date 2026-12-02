import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { borrowerIdMappedToDealIdapi, handelsubmitdatafilter, regular_Api, withdrawriaseapipay } from "../../../HttpRequest/afterlogin";
import Header from "../../../Header/Header";
import "./InvoiceGrid.css";
import "./RegularRunningDeal.css";
import SideBar from "../../../SideBar/SideBar";
import { Table, Pagination } from "antd";
import { withdrawriaseapi11 } from "../../Base UI Elements/SweetAlert";
import Swal from "sweetalert2";
import { error } from "jquery";
import Borrowermodel from "../Utills/Modals/Borrowermodel";
import DealReturnCalculator from "./DealReturnCalculator";

const RegularRunningDeal = () => {
  const [regular_runningDeal, setRegularRunningDeal] = useState({
    apidata: "",
    dealtype: "HAPPENING",
    paginationCount: 1,
    pageno: 1,
  });
  const [borrowerview, setborrowerview] = useState([]); const [borrowerfilelink, setborrowerfilelik] = useState("")
  const [calcDeal, setCalcDeal] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dealFilter, setDealFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("DEFAULT");
  const [copiedDealId, setCopiedDealId] = useState(null);


  const [borrowermodelopen, setborrowermodelopen] = useState(false)
  const groupName = localStorage.getItem("groupName")



  const [withdrawriaseapi, setwithdrawriaseapi] = useState({
    message: "",
    status: null,
    amount: "",
  })



  const [searchinput, setinputserach] = useState("");



  const statementHideProps = () => {
    // setborrowermodelopen(!borrowermodelopen);
  };
  const statementHideProps1 = () => {

    setborrowermodelopen(!borrowermodelopen);
  };
  const navigate = useNavigate();
  const dataSource = [];

  const [filterdata, setfilterData] = useState([])
  regular_runningDeal.apidata != ""
    ? dataSource.push({
      key: Math.random(),
      name: regular_runningDeal.apidata.dealName,
      loanamount: regular_runningDeal.apidata.dealAmount,
      availablelimit: regular_runningDeal.apidata.remainingAmountInDeal,
      tenureinmonths: regular_runningDeal.apidata.duration,
      funding: regular_runningDeal.apidata.fundStartDate,
      fundingdate: regular_runningDeal.apidata.fundEndDate,
      minimumparticipation:
        regular_runningDeal.apidata.minimumPaticipationAmount,
      maximumparticipation:
        regular_runningDeal.apidata.lenderParticiptionLimit,
    })
    : null;
  const columns = [
    {
      title: "Deal Info",
      dataIndex: "Deal Info",
      key: "deal",
    },
    {
      title: "Participation Details",
      dataIndex: "loanamount",
      key: "loanamount",
    },
    {
      title: "Duration & Time Limits",
      dataIndex: "availablelimit",
      key: "availablelimit",
    },
    {
      title: "ROI & Withdrawal Details",
      dataIndex: "tenureinmonths",
      key: "tenureinmonths",
    },
    {
      title: "Participate",
      dataIndex: "funding",
      key: "funding",
    },
  ];

  const changepagination = (pros) => {
    setRegularRunningDeal({
      ...regular_runningDeal,
      pageno: pros,
    });
  };

  useEffect(() => {
    const urlparams = window.location.pathname;
    const urldealname = urlparams.slice(1);

    const handleRegular = () => {
      setIsLoading(true);
      const response = regular_Api(
        regular_runningDeal.dealtype,
        urldealname,
        regular_runningDeal.pageno
      );

      response
        .then((data) => {
          setRegularRunningDeal((prev) => ({
            ...prev,
            apidata: data.data,
            paginationCount: data.data.totalCount,
          }));
        })
        .catch(() => {})
        .finally(() => {
          setIsLoading(false);
        });
    };

    handleRegular();
    return () => { };
  }, [regular_runningDeal.pageno]);



  useEffect(() => {


    const withdrawriase = () => {
      const response = withdrawriaseapipay(withdrawriaseapi.status)

      response.then((data) => {
        console.log(data.data.status)
        if (data.status === 200) {
          setwithdrawriaseapi({
            message: data.data.status,
            amount: data.data.amount
          })
        } else {
          setwithdrawriaseapi({
            message: null
          })
        }

      });
    };

    withdrawriase();
  }, [])



  const withdrawriaseapi11 = (navigate, dealId, message, amount) => {
    Swal.fire({
      // title: "error",
      text: message,
      icon: "warning",
      showCancelButton: true,
      cancelButtonText: "Continue to particpate",
      showConfirmButton: true,
      confirmButtonText: "Cancel withdrawal",
    }).then((result) => {
      if (result.isConfirmed) {
        withdrawriaseapipay("yes")
          .then((data) => {
            // Swal.fire({
            //   title: "Processing fee paid successfully!",
            //   icon: "success",
            //   showCancelButton: true,
            //   cancelButtonText: "cancel",
            //   showConfirmButton: true,
            //   confirmButtonText: "ok",
            // });
            navigate(`/participatedeal?dealId=${dealId}`);  // Correct use of navigate passed as an argument
          })
          .catch((error) => {
            // Handle error if needed
            console.log(error)
          });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        // Navigate when "Participate" is clicked
        navigate(`/participatedeal?dealId=${dealId}&amount=${amount}`);
      }
    });
  };

  const oncliclparticpated = (dealId) => {
    console.log(withdrawriaseapi.message)
    withdrawriaseapi11(navigate, dealId, withdrawriaseapi.message, withdrawriaseapi.amount)
  }

  <div className="col-auto">
    <span
      type="button"
      className="badge bg-primary-dark"
      onClick={() => borrowerIdMappedToDealId(data.dealId)}
    >
      <i className="fa fa-eye"></i> View borrowers document
    </span>
  </div>


  const borrowerIdMappedToDealId = (dealId) => {
    setborrowermodelopen(!borrowermodelopen)
    const response = borrowerIdMappedToDealIdapi(dealId);
    response.then((data) => {
      if (data.status == 200) {
        setborrowerview(data.data)
        console.log(data.data);

      }

    }).catch((error) => {
      console.log(error)
    })
  }
  const handlechange = (event) => {
    setinputserach(event.target.value)

  }

  const rawDealsList =
    regular_runningDeal.apidata?.listOfDealsInformationToLender || [];

  const displayedDeals = useMemo(() => {
    const q = searchinput.trim().toLowerCase();
    let list = rawDealsList.filter((d) => {
      if (dealFilter === "ATW" && d.withdrawStatus !== "YES") return false;
      if (dealFilter === "OPEN" && d.feeStatusToParticipate === "Achieved")
        return false;
      if (dealFilter === "NEW" && d.dealCreatedType !== "NEW") return false;
      if (!q) return true;
      const haystack = `${d.dealId ?? ""} ${d.dealName ?? ""} ${
        d.messageSentToLenders ?? ""
      }`.toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === "ROI_DESC") {
      list = [...list].sort(
        (a, b) => Number(b.rateOfInterest || 0) - Number(a.rateOfInterest || 0)
      );
    } else if (sortBy === "LIMIT_DESC") {
      list = [...list].sort(
        (a, b) =>
          Number(b.remainingAmountToPaticipateInDeal || 0) -
          Number(a.remainingAmountToPaticipateInDeal || 0)
      );
    } else if (sortBy === "TENURE_ASC") {
      list = [...list].sort(
        (a, b) => Number(a.duration || 0) - Number(b.duration || 0)
      );
    }
    return list;
  }, [rawDealsList, searchinput, dealFilter, sortBy]);

  const handleCopyDealId = (dealId) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(String(dealId)).catch(() => {});
    }
    setCopiedDealId(dealId);
    setTimeout(() => {
      setCopiedDealId((prev) => (prev === dealId ? null : prev));
    }, 1800);
  };




  // const handlesubmitfilterdeal = async (searchinput) => {


  //   console.log(searchinput)
  //   try {
  //     const response = await handelsubmitdatafilter(searchinput);
  //     console.log(response)
  //     setfilterData(response.data);

  //   } catch (error) {
  //     console.log(error)
  //   }
  // }
  return (
    <>
      <div className="main-wrapper">
        {/* Header */}
        <Header />
        {/* Sidebar */}
        <SideBar />
        {/* Page Wrapper */}
        <div className="page-wrapper rrd-page">
          <div className="content container-fluid rrd-content">
            {/* Page Header & Pagination */}
            <div className="rrd-header-bar">
              <div className="rrd-title-group">
                <span className="rrd-title-icon" aria-hidden="true">
                  <i className="fa-solid fa-chart-simple" />
                </span>
                <div className="rrd-title-text">
                  <h3 className="rrd-page-title">Running Deals</h3>
                  <p className="rrd-page-subtitle">
                    View and participate in active lending deals.
                  </p>
                </div>
              </div>

              <div className="rrd-header-actions">
                <div className="rrd-quick-links">
                  <Link to="/todaydeal" className="rrd-quick-pill">
                    Today Deals
                  </Link>
                  <Link to="/myRunningDeals" className="rrd-quick-pill is-emerald">
                    My Participated Deals
                  </Link>
                  <Link to="/myclosedDeals" className="rrd-quick-pill">
                    Closed Deals
                  </Link>
                </div>

                <div className="rrd-pagination-wrap">
                  <Pagination
                    defaultCurrent={1}
                    total={regular_runningDeal.paginationCount}
                    onChange={changepagination}
                  />
                </div>
              </div>
            </div>

            {borrowermodelopen && (
              <>
                <Borrowermodel
                  data={borrowerview}
                  hidefun={statementHideProps1}
                />
              </>
            )}

            {isLoading && !regular_runningDeal.apidata && (
              <div className="rrd-deals-list" aria-busy="true" aria-label="Loading running deals">
                {[0, 1].map((n) => (
                  <div className="rrd-skeleton-card" key={n}>
                    <div className="rrd-skel-grid">
                      <div className="rrd-skel-box" />
                      <div className="rrd-skel-box" />
                      <div className="rrd-skel-box" />
                      <div className="rrd-skel-box" />
                    </div>
                    <div className="rrd-skel-bar" />
                    <div className="rrd-skel-grid">
                      <div className="rrd-skel-box" />
                      <div className="rrd-skel-box" />
                      <div className="rrd-skel-box" />
                      <div className="rrd-skel-box" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {regular_runningDeal.apidata?.listOfDealsInformationToLender && (
              <>
                {regular_runningDeal.apidata.listOfDealsInformationToLender
                  .length > 0 ? (
                  <>
                    {/* Search, Filter Chips & Sort Toolbar */}
                    <div className="rrd-toolbar">
                      <div className="rrd-search-box">
                        <i
                          className="fa-solid fa-magnifying-glass rrd-search-icon"
                          aria-hidden="true"
                        />
                        <input
                          type="search"
                          className="rrd-search-input"
                          placeholder="Search by Deal ID, Deal Name, or comments..."
                          aria-label="Search running deals"
                          value={searchinput}
                          onChange={handlechange}
                        />
                        {searchinput && (
                          <button
                            type="button"
                            className="rrd-search-clear"
                            aria-label="Clear search"
                            onClick={() => setinputserach("")}
                          >
                            <i className="fa-solid fa-xmark" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <div
                        className="rrd-filter-chips"
                        role="group"
                        aria-label="Filter deals"
                      >
                        {[
                          { id: "ALL", label: "All Deals" },
                          { id: "OPEN", label: "Open" },
                          { id: "ATW", label: "ATW Enabled" },
                          { id: "NEW", label: "New Lender" },
                        ].map((chip) => (
                          <button
                            key={chip.id}
                            type="button"
                            className={`rrd-chip ${
                              dealFilter === chip.id ? "is-active" : ""
                            }`}
                            aria-pressed={dealFilter === chip.id}
                            onClick={() => setDealFilter(chip.id)}
                          >
                            {chip.label}
                          </button>
                        ))}
                      </div>

                      <div className="rrd-sort-wrap">
                        <label
                          htmlFor="rrd-sort-select"
                          className="rrd-sort-label"
                        >
                          Sort:
                        </label>
                        <select
                          id="rrd-sort-select"
                          className="rrd-sort-select"
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                        >
                          <option value="DEFAULT">Default Order</option>
                          <option value="ROI_DESC">Highest ROI</option>
                          <option value="LIMIT_DESC">
                            Most Available Limit
                          </option>
                          <option value="TENURE_ASC">Shortest Tenure</option>
                        </select>
                      </div>
                    </div>

                    {displayedDeals.length === 0 ? (
                      <div className="rrd-empty-filter">
                        <h5>No matching deals on this page</h5>
                        <p className="mb-3">
                          Try clearing your search text or filter selection.
                        </p>
                        <button
                          type="button"
                          className="rrd-chip is-active"
                          onClick={() => {
                            setinputserach("");
                            setDealFilter("ALL");
                            setSortBy("DEFAULT");
                          }}
                        >
                          Reset filters
                        </button>
                      </div>
                    ) : (
                      <div className="rrd-deals-list">
                        {displayedDeals.map((data, index) => {
                          const rawPct = (
                            (data.totalPaticipatedAmount / data.dealAmount) *
                            100
                          ).toFixed(2);
                          const clampedPct = Math.min(
                            100,
                            Math.max(0, Number(rawPct) || 0)
                          );
                          const isCopied = copiedDealId === data.dealId;

                          return (
                            <article
                              className="rrd-deal-card"
                              key={data.dealId || index}
                            >
                              {/* Top 4 Key Metric Tiles */}
                              <div className="rrd-top-metrics">
                                <div className="rrd-metric-tile">
                                  <span
                                    className="rrd-tile-icon"
                                    aria-hidden="true"
                                  >
                                    <i className="fa-regular fa-file-lines" />
                                  </span>
                                  <div className="rrd-tile-body">
                                    <span className="rrd-tile-label">
                                      Deal Id
                                    </span>
                                    <div className="rrd-tile-value-row">
                                      <span className="rrd-tile-value">
                                        {data.dealId}
                                      </span>
                                      <button
                                        type="button"
                                        className={`rrd-copy-btn ${
                                          isCopied ? "is-copied" : ""
                                        }`}
                                        aria-label={
                                          isCopied
                                            ? `Copied Deal ID ${data.dealId}`
                                            : `Copy Deal ID ${data.dealId}`
                                        }
                                        title={
                                          isCopied ? "Copied!" : "Copy Deal ID"
                                        }
                                        onClick={() =>
                                          handleCopyDealId(data.dealId)
                                        }
                                      >
                                        <i
                                          className={`fa-solid ${
                                            isCopied ? "fa-check" : "fa-copy"
                                          }`}
                                          aria-hidden="true"
                                        />
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                <div className="rrd-metric-tile is-wide">
                                  <span
                                    className="rrd-tile-icon"
                                    aria-hidden="true"
                                  >
                                    <i className="fa-solid fa-layer-group" />
                                  </span>
                                  <div className="rrd-tile-body">
                                    <span className="rrd-tile-label">
                                      Deal Name
                                    </span>
                                    <span className="rrd-tile-value">
                                      {data.dealName}
                                    </span>
                                  </div>
                                </div>

                                <div className="rrd-metric-tile">
                                  <span
                                    className="rrd-tile-icon"
                                    aria-hidden="true"
                                  >
                                    <i className="fa-solid fa-percent" />
                                  </span>
                                  <div className="rrd-tile-body">
                                    <span className="rrd-tile-label">ROI</span>
                                    <span className="rrd-tile-value">
                                      {data.repaymentType === "YEARLY" && (
                                        <>
                                          {(data.rateOfInterest * 12).toFixed(
                                            2
                                          )}{" "}
                                          % P.A
                                        </>
                                      )}
                                      {data.repaymentType === "MONTHLY" && (
                                        <>{data.rateOfInterest} % P.M</>
                                      )}
                                      {data.repaymentType === "PERDAY" && (
                                        <>
                                          {data.rateOfInterest.toFixed(2)} % P.D
                                        </>
                                      )}
                                    </span>
                                  </div>
                                </div>

                                <div className="rrd-metric-tile">
                                  <span
                                    className="rrd-tile-icon"
                                    aria-hidden="true"
                                  >
                                    <i className="fa-regular fa-calendar" />
                                  </span>
                                  <div className="rrd-tile-body">
                                    <span className="rrd-tile-label">
                                      Tenure
                                    </span>
                                    <span className="rrd-tile-value">
                                      {data.duration}{" "}
                                      {data.repaymentType == "PERDAY"
                                        ? data.duration > 1
                                          ? "Days"
                                          : "Day"
                                        : data.duration > 1
                                        ? "Months"
                                        : "Month"}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Deal Value Pill & Context Badges */}
                              <div className="rrd-deal-value-row">
                                <div className="rrd-deal-value-pill">
                                  <span
                                    className="rrd-deal-value-icon"
                                    aria-hidden="true"
                                  >
                                    <i className="fa-solid fa-sack-dollar" />
                                  </span>
                                  <span>
                                    Deal Value :{" "}
                                    <strong>
                                      INR{" "}
                                      {data.dealAmount.toLocaleString("en-IN")}
                                    </strong>
                                  </span>
                                </div>

                                <div className="rrd-deal-badges">
                                  {data.withdrawStatus == "YES" && (
                                    <span className="rrd-tag-pill is-atw">
                                      <i
                                        className="fa-solid fa-bolt"
                                        aria-hidden="true"
                                      />
                                      ATW Eligible
                                    </span>
                                  )}
                                  {data.dealCreatedType === "NEW" && (
                                    <span className="rrd-tag-pill is-new">
                                      <i
                                        className="fa-solid fa-user-plus"
                                        aria-hidden="true"
                                      />
                                      New Lender Only
                                    </span>
                                  )}
                                  {data.feeStatusToParticipate !== "Achieved" && (
                                    <span className="rrd-tag-pill is-open">
                                      <i
                                        className="fa-solid fa-circle-check"
                                        aria-hidden="true"
                                      />
                                      Open
                                    </span>
                                  )}
                                </div>
                              </div>

                            {/* Timing, Comments & Fee Status Panel */}
                            <div className="rrd-details-panel">
                              <div className="rrd-details-col">
                                <div className="rrd-detail-line">
                                  <i
                                    className="fa-regular fa-calendar-check rrd-detail-icon"
                                    aria-hidden="true"
                                  />
                                  <span className="rrd-detail-key">
                                    Deal Opened Time :
                                  </span>
                                  <span className="rrd-detail-val">
                                    {data.fundsAcceptanceStartDate}
                                  </span>
                                </div>
                                <div className="rrd-detail-line">
                                  <i
                                    className="fa-regular fa-calendar-xmark rrd-detail-icon"
                                    aria-hidden="true"
                                  />
                                  <span className="rrd-detail-key">
                                    Deal Closing Time :
                                  </span>
                                  <span className="rrd-detail-val">
                                    {data.fundsAcceptanceEndDate}
                                  </span>
                                </div>
                                <div className="rrd-detail-line">
                                  <i
                                    className="fa-solid fa-users rrd-detail-icon"
                                    aria-hidden="true"
                                  />
                                  <span className="rrd-detail-key">
                                    First Participation :
                                  </span>
                                  <span className="rrd-detail-val">
                                    {data.firstParticipationDate}
                                  </span>
                                </div>
                              </div>

                              <div className="rrd-details-col is-right">
                                <div className="rrd-detail-line">
                                  <i
                                    className="fa-regular fa-comment-dots rrd-detail-icon"
                                    aria-hidden="true"
                                  />
                                  <span className="rrd-detail-key">Comments :</span>
                                  <span className="rrd-detail-val">
                                    {data.messageSentToLenders}
                                  </span>
                                </div>
                                <div className="rrd-detail-line">
                                  <i
                                    className="fa-solid fa-tag rrd-detail-icon"
                                    aria-hidden="true"
                                  />
                                  <span className="rrd-detail-key">
                                    Fee Status To Participate :
                                  </span>
                                  <span className="rrd-detail-val">
                                    {data.feeStatusToParticipate}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Conditional Status Alerts (Preserved Verbatim) */}
                            {(data.feeStatusToParticipate === "Achieved" ||
                              data.dealCreatedType === "NEW") && (
                              <div className="rrd-alerts-wrap">
                                {data.feeStatusToParticipate === "Achieved" && (
                                  <div className="rrd-alert-banner" role="alert">
                                    <i
                                      className="fa-solid fa-circle-info"
                                      aria-hidden="true"
                                    />
                                    <span>This Deal is closed</span>
                                  </div>
                                )}
                                {data.dealCreatedType === "NEW" && (
                                  <div className="rrd-alert-banner" role="alert">
                                    <i
                                      className="fa-solid fa-user-plus"
                                      aria-hidden="true"
                                    />
                                    <span>This Deal is for only New Lender</span>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Participation Progress Bar */}
                            <div className="rrd-progress-wrap">
                              <div className="rrd-progress-row">
                                <span className="rrd-progress-label">
                                  Participation Progress
                                </span>
                                <div
                                  className="rrd-progress-track"
                                  role="progressbar"
                                  aria-label="Participation Progress"
                                  aria-valuenow={clampedPct}
                                  aria-valuemin={0}
                                  aria-valuemax={100}
                                >
                                  <div
                                    className="rrd-progress-fill"
                                    style={{ width: `${clampedPct}%` }}
                                  />
                                </div>
                                <span className="rrd-progress-pct">{rawPct}%</span>
                              </div>
                              <div className="rrd-progress-meta">
                                <strong>
                                  INR{" "}
                                  {(
                                    data.totalPaticipatedAmount || 0
                                  ).toLocaleString("en-IN")}
                                </strong>{" "}
                                participated of{" "}
                                <strong>
                                  INR {data.dealAmount.toLocaleString("en-IN")}
                                </strong>
                              </div>
                            </div>

                            {/* Sub-Metrics Strip */}
                            <div className="rrd-sub-metrics">
                              <div className="rrd-sub-tile">
                                <span className="rrd-sub-icon" aria-hidden="true">
                                  <i className="fa-solid fa-coins" />
                                </span>
                                <div className="rrd-tile-body">
                                  <span className="rrd-sub-label">
                                    Available Limit
                                  </span>
                                  <span className="rrd-sub-value">
                                    INR{" "}
                                    {data.remainingAmountToPaticipateInDeal.toLocaleString(
                                      "en-IN"
                                    )}
                                  </span>
                                </div>
                              </div>

                              <div className="rrd-sub-tile">
                                <span className="rrd-sub-icon" aria-hidden="true">
                                  <i className="fa-solid fa-layer-group" />
                                </span>
                                <div className="rrd-tile-body">
                                  <span className="rrd-sub-label">Min Amount</span>
                                  <span className="rrd-sub-value">
                                    INR{" "}
                                    {data.minimumAmountInDeal.toLocaleString("en-IN")}
                                  </span>
                                </div>
                              </div>

                              <div className="rrd-sub-tile">
                                <span className="rrd-sub-icon" aria-hidden="true">
                                  <i className="fa-solid fa-cubes" />
                                </span>
                                <div className="rrd-tile-body">
                                  <span className="rrd-sub-label">Max Amount</span>
                                  <span className="rrd-sub-value">
                                    INR{" "}
                                    {data.lenderPaticipationLimit.toLocaleString(
                                      "en-IN"
                                    )}
                                  </span>
                                </div>
                              </div>

                              <div className="rrd-sub-tile">
                                <span className="rrd-sub-icon" aria-hidden="true">
                                  <i className="fa-solid fa-right-left" />
                                </span>
                                <div className="rrd-tile-body">
                                  <span className="rrd-sub-label">ATW</span>
                                  <span className="rrd-sub-value">
                                    {data.withdrawStatus}
                                  </span>
                                </div>
                              </div>

                              {data.withdrawStatus == "YES" && (
                                <div className="rrd-sub-tile">
                                  <span className="rrd-sub-icon" aria-hidden="true">
                                    <i className="fa-solid fa-percent" />
                                  </span>
                                  <div className="rrd-tile-body">
                                    <span className="rrd-sub-label">ATW ROI</span>
                                    <span className="rrd-sub-value">
                                      {data.roiForWithdraw} %
                                    </span>
                                  </div>
                                </div>
                              )}

                              <div className="rrd-sub-tile">
                                <span className="rrd-sub-icon" aria-hidden="true">
                                  <i className="fa-solid fa-shield-halved" />
                                </span>
                                <div className="rrd-tile-body">
                                  <span className="rrd-sub-label">Deal Status</span>
                                  <span className="rrd-sub-value is-status">
                                    {data.fundingStatus}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Action Buttons Footer (All Existing Conditions Preserved) */}
                            <footer className="rrd-card-actions">
                              {withdrawriaseapi.message === null ? (
                                <>
                                  {data.lenderPaticipateStatus && (
                                    <>
                                      {data.dealCreatedType === "ANY" ? (
                                        <Link
                                          to={`/participatedeal?dealId=${data.dealId}`}
                                          className="rrd-btn rrd-btn-participate"
                                          disabled={data.lenderPaticipateStatus}
                                        >
                                          <i
                                            className="fa fa-forward"
                                            aria-hidden="true"
                                          />
                                          <span>Participate</span>
                                        </Link>
                                      ) : (
                                        <>
                                          {groupName === "NewLender" ? (
                                            <Link
                                              to={`/participatedeal?dealId=${data.dealId}`}
                                              className="rrd-btn rrd-btn-participate"
                                              disabled={data.lenderPaticipateStatus}
                                            >
                                              <i
                                                className="fa fa-forward"
                                                aria-hidden="true"
                                              />
                                              <span>Participate</span>
                                            </Link>
                                          ) : (
                                            <button
                                              type="button"
                                              className="rrd-btn rrd-btn-participate is-disabled"
                                              disabled
                                            >
                                              <span>Participate</span>
                                            </button>
                                          )}
                                        </>
                                      )}
                                    </>
                                  )}
                                </>
                              ) : (
                                <>
                                  {data.dealCreatedType === "NEW" ? (
                                    <></>
                                  ) : (
                                    <button
                                      type="button"
                                      className="rrd-btn rrd-btn-participate"
                                      onClick={() => oncliclparticpated(data.dealId)}
                                    >
                                      <i
                                        className="fa fa-forward"
                                        aria-hidden="true"
                                      />
                                      <span>Participate</span>
                                    </button>
                                  )}
                                </>
                              )}

                              {data.dealId >= 740 && (
                                <button
                                  type="button"
                                  className="rrd-btn rrd-btn-secondary"
                                  onClick={() =>
                                    borrowerIdMappedToDealId(data.dealId)
                                  }
                                >
                                  <i className="fa fa-eye" aria-hidden="true" />
                                  <span>View Borrower Documents</span>
                                </button>
                              )}

                              {data.dealId >= 740 && (
                                <Link
                                  className="rrd-btn rrd-btn-secondary"
                                  to={data.dealLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <i className="fa fa-link" aria-hidden="true" />
                                  <span>View Borrower Drive Link</span>
                                </Link>
                              )}

                              <button
                                type="button"
                                className="rrd-btn rrd-btn-calc"
                                onClick={() => setCalcDeal(data)}
                              >
                                <i
                                  className="fa-solid fa-calculator"
                                  aria-hidden="true"
                                />
                                <span>Calculate Returns</span>
                              </button>
                            </footer>
                          </article>
                        );
                      }
                    )}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="card">
                    <Table
                      columns={columns}
                      dataSource={
                        regular_runningDeal.apidata
                          .listOfDealsInformationToLender.length !== 0
                          ? dataSource
                          : []
                      }
                    />
                  </div>
                )}
              </>
            )}


            {/* {regular_runningDeal.apidata.listOfDealsInformationToLender && (
              <>
                <div className="card">
                  <Table
                    columns={columns}
                    dataSource={
                      regular_runningDeal.apidata.listOfDealsInformationToLender
                        .length !== 0
                        ? dataSource
                        : []
                    }
                  />
                </div>
              </>
            )} */}

          </div>
        </div>
        {/* /Page Wrapper */}
      </div>
      {calcDeal && (
        <DealReturnCalculator deal={calcDeal} onClose={() => setCalcDeal(null)} />
      )}
      {/* /Main Wrapper */}
    </>
  );
};

export default RegularRunningDeal;
