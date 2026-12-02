import moment from "moment";
import React, { useState, useEffect, useMemo, useRef } from "react";
import SideBar from "../../SideBar/SideBar";
import Header from "../../Header/Header";
import { Link, useNavigate } from "react-router-dom";
import FeatherIcon from "feather-icons-react";
import PhoneInput from "react-phone-number-input";
import "./Profile.css";
import { Success, WarningBackendApi } from "../Base UI Elements/SweetAlert";
import axios from "axios";
import {
  notificationssucces,
  toastrSuccess,
  toastrWarning,
} from "../Base UI Elements/Toast";

import {
  profileupadate,
  getUserDetails,
  sendMoblieOtp,
  loadlendernomineeDetails,
  savenomineeDeatailsApi,
  verifyBankAccountAndIfsc,
  updatebankDetails,
  uploadkyc,
  getPanDoc,
  getdataPassport,
  getdatachequeLeaf,
  getdataDrivingLicence,
  getdataVoterId,
  getdataAadhar,
  handlepincodeapicall,
  sendWhatsappOtpapi,
  verifyWhatsappOtpapi,
  base_url,
} from "../../HttpRequest/afterlogin";

import { useSelector } from "react-redux";

const Profile = () => {
  const reduxStoreData = useSelector((data) => data.counter.userProfile);
  const reduxStoreDataDashboard = useSelector(
    (data) => data.dashboard.fetchDashboard
  );

  const [dashboarddata, setdashboarddata] = useState({
    sendotpbtn: true,
    sendotpbtnText: "Send OTP",
    sendOtpsession: "",
    verifyotp: true,
    verifyotpText: "Verify IFSC",
    submitbankdeatail: false,
    profileData: null,
    isValid: false,
  });

  const [whatappnumber, setwhatappnumber] = useState({
    whatapp: "",
    otp: "",
    submit: true,
    whatapperror: "",
    otperror: "",
  });






  const [value, setValue] = useState("");

  const [userProfile, setUserProfile] = useState({
    address: "",
    city: "",
    dob: "",
    facebookUrl: "",
    fatherName: "",
    firstName: "",
    lastName: "",
    linkedinUrl: "",
    locality: "",
    middleName: "",
    panNumber: "",
    permanentAddress: "",
    pinCode: "",
    state: "",
    twitterUrl: "",
    whatsAppNumber: "",
    aadharNumber: "",
    aadharerror: "",
    mobileNumber: "",
    email: "",
    addresserror: "",
    cityer: "",
    doberror: "",
    fatherNameerror: "",
    firstNamrror: "",
    lastNamerror: "",
    panNumbererror: "",
    permanentAddresserror: "",
    pinCodeerror: "",
    stateerror: "",
    whatsAppNumbererror: "",
    aadhaarNumbererror: "",
    mobileNumbererror: "",
    emailerror: "",
  });

  const [bankaccountprofile, setBankaccountProfile] = useState({
    sendMobileOtp: "",
    moblieNumber: "",
    bankAccount: "",
    accountNumber: "",
    bankAddress: "",
    bankName: "",
    branchName: "",
    confirmAccountNumber: "",
    ifscCode: "",
    mobileOtp: "",
    mobileOtpSession: "",
    bankAccountError: "",
    updateBankDetails: true,
    nameAtBank: "",
    bankCity: "",
    moblieNumbererror: "",
    bankAccounterror: "",
    accountNumbererror: "",
    bankAddresserror: "",
    bankNameerror: "",
    branchNameerror: "",
    confirmAccountNumbererror: "",
    ifscCodeerror: "",
    mobileOtperror: "",
    mobileOtpSessionerror: "",
    nameAtBankerror: "",
    bankCityerror: "",
    isbankprofilevaild: true,
    accountStatusCode: "",
  });


  const [valid, setvalid] = useState(true)
  const [nomineeDetails, setnomineeDetails] = useState({
    nomineeName: "",
    relation: "",
    nomineeEmail: "",
    nomineeMobile: "",
    accountNo: "",
    nomineeNameerror: "",
    relationerror: "",
    nomineeEmaileeror: "",
    nomineeMobileerror: "",
    accountNoerror: "",
    nomineeIfsc: "",
    bank: "",
    branch: "",
    nomineecity: "",
    bankerror: "",
    brancherror: "",
    nomineeIfscerror: "",
    nomineecityerror: "",
    copyerror: "",
    isdeatail: false,
    isbtndisable: true,
  });

  const [kyc, setKyc] = useState({
    aadhar: "",
    Passport: "",
    PanCard: "",
    CHEQUELEAF: "",
    DRIVINGLICENCE: "",
    VOTERID: "",
    isValid: true,
  });


  const [verifyingIfsc, setVerifyingIfsc] = useState(false);
  const [sendingBankOtp, setSendingBankOtp] = useState(false);
  const [savingBankDetails, setSavingBankDetails] = useState(false);

  const history = useNavigate();
  const handlebankchange = (event) => {
    const { value, name } = event.target;
    const nextValue = name === "ifscCode" ? value.toUpperCase() : value;
    setBankaccountProfile((prev) => ({
      ...prev,
      [name]: nextValue,
      ...(name === "accountNumber" && { accountNumbererror: "" }),
      ...(name === "ifscCode" && { ifscCodeerror: "" }),
      ...(name === "moblieNumber" && { moblieNumbererror: "" }),
      ...(name === "mobileOtp" && { mobileOtperror: "" }),
    }));
  };


  useEffect(() => {
    if (value === "" || value === null) {
      setvalid(true);
    } else {
      setvalid(false);
    }
  }, [value]);
  const handlechangewhatapp = (event) => {
    const { value, name } = event.target;
    setwhatappnumber({
      ...whatappnumber,
      [name]: value,
    });
  };



  const sendWhatsappOtpapi1 = () => {

    console.log(typeof (value))
    if (value && value !== "") {

      console.log("whatapp pass")
      console.log(value)
      const response = sendWhatsappOtpapi(whatappnumber, value);
      console.log(response);




      if (response.status === 200) {
        notificationssucces()
      }

      response.then((data) => {
        if (data.request.status === 200) {
          setwhatappnumber({
            ...whatappnumber,
            submit: !whatappnumber.submit,
          });
          notificationssucces();
        } else if (data.response.data.errorCode !== "200") {
          WarningBackendApi("warning", data.response.data.errorMessage);
// toastrWarning(data.response.data.errorMessage, "top-right")

        }
      });
    } else {
      console.log("success")
      setwhatappnumber({
        ...whatappnumber,
        whatapperror: "Please enter a valid WhatsApp number."
      })
    }

  };
  const sendWhatsappOtpapi111 = () => {

    console.log(typeof (value))
    if (value && value !== "" && value.length >= 13) {

      const response = sendWhatsappOtpapi(whatappnumber, value);
      console.log(response);

      if (response.status === 200) {
        notificationssucces()
      }

      response.then((data) => {
        if (data.request.status === 200) {
          notificationssucces();
        } else if (data.response.data.errorCode !== "200") {
          WarningBackendApi("warning", data.response.data.errorMessage);

        }
      });
    } else {

    }

  };

  const verifyWhatsappOtp = () => {
    console.log(typeof (whatappnumber.otp))
    if (whatappnumber.otp && whatappnumber.otp !== "" && whatappnumber.otp.length === 4) {
      const response = verifyWhatsappOtpapi(whatappnumber);
      console.log(response);
      // if(response.status === 200){

      //   notifications1()
      // }

      response.then((data) => {
        if (data.request.status === 200) {
          // notifications1();
          Success("Sucess", "WhatsApp OTP verified successfully")
          history("/dashboard")
        } else if (data.response.data.errorCode !== "200") {
          WarningBackendApi("warning", data.response.data.errorMessage);
          // toastrWarning(data.response.data.errorMessage, "top-right")

        }
      });
    } else {
      setwhatappnumber({
        ...whatappnumber,
        otperror: "Please enter a valid OTP"
      })
    }
  };
  useEffect(() => {
    if (userProfile.aadharerror >= 12) {
      setUserProfile((prev) => ({
        ...prev,
        aadharerror: "aadhaar Number must be 12 digit",
      }));
    } else {
      setUserProfile((prev) => ({
        ...prev,
        aadharerror: "",
      }));
    }
  }, [userProfile.aadharerror]);
  const handlerNominee = (event) => {
    const { value, name } = event.target;
    setnomineeDetails((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "nomineeName" && { nomineeNameerror: "" }),
      ...(name === "relation" && { relationerror: "" }),
      ...(name === "nomineeEmail" && { nomineeEmaileeror: "" }),
      ...(name === "nomineeMobile" && { nomineeMobileerror: "" }),
      ...(name === "accountNo" && { accountNoerror: "" }),
      ...(name === "nomineeIfsc" && { nomineeIfscerror: "" }),
      ...(name === "bank" && { bankerror: "" }),
      ...(name === "nomineecity" && { nomineecityerror: "" }),
      ...(name === "branch" && { brancherror: "" }),
    }));
  };

  useEffect(() => {
    const isvalid =
      nomineeDetails.accountNo !== "" &&
      nomineeDetails.bank !== "" &&
      nomineeDetails.branch !== "" &&
      nomineeDetails.nomineeEmail !== "" &&
      nomineeDetails.nomineeIfsc !== "" &&
      nomineeDetails.nomineeMobile !== "" &&
      nomineeDetails.nomineeName !== "" &&
      nomineeDetails.relation !== "" &&
      nomineeDetails.nomineecity !== "";
    if (isvalid) {
      setnomineeDetails((prev) => ({
        ...prev,
        isbtndisable: false,
        isdeatail: true,
      }));
    } else {
      setnomineeDetails((prev) => ({
        ...prev,
        isbtndisable: true,
      }));
    }
  }, [
    nomineeDetails.accountNo,
    nomineeDetails.bank,
    nomineeDetails.branch,
    nomineeDetails.nomineeEmail,
    nomineeDetails.nomineeIfsc,
    nomineeDetails.nomineeMobile,
    nomineeDetails.nomineeName,
    nomineeDetails.relation,
    nomineeDetails.nomineecity,
  ]);

  const handleKeyPress = (event) => {
    const inputChar = event.key;
    // Names, relations, cities, and bank names may contain internal spaces.
    const regex = /^[a-zA-Z ]*$/;

    if (!regex.test(inputChar) && inputChar !== "Backspace") {
      event.preventDefault();
    }
  };

  const handleKeyPressNumber = (event) => {
    const inputChar = event.key;
    const regex = /^[0-9]*$/;

    if (!regex.test(inputChar) && inputChar !== "Backspace") {
      event.preventDefault();
    }
  };


  const handleKeyPressNumberCapital = (event) => {
    const inputChar = event.key;
    const regex = /^[A-Z0-9]*$/;

    if (!regex.test(inputChar) && inputChar !== "Backspace") {
      event.preventDefault();
    }
  };

  useEffect(() => {
    if (
      bankaccountprofile.accountNumber ===
      bankaccountprofile.confirmAccountNumber
      // bankaccountprofile.confirmAccountNumber !== "" &&
      // bankaccountprofile.accountNumber !== ""
    ) {
      setBankaccountProfile((prev) => ({
        ...prev,
        confirmAccountNumbererror: "",
        isbankprofilevaild: false,
      }));
    } else {
      setBankaccountProfile((prev) => ({
        ...prev,
        confirmAccountNumbererror: "Account numbers do not match!",
        isbankprofilevaild: true,
      }));
    }
  }, [
    bankaccountprofile.accountNumber,
    bankaccountprofile.confirmAccountNumber,
  ]);
  const savebankdetailsProfile = async () => {
    if (dashboarddata.isValid === true) {
      if (
        bankaccountprofile.mobileOtp === "" ||
        bankaccountprofile.mobileOtp === null
      ) {
        setBankaccountProfile((prev) => ({
          ...prev,
          mobileOtperror: "Enter the OTP",
        }));
        return;
      }

      setSavingBankDetails(true);
      try {
        const data = await updatebankDetails(bankaccountprofile);
        const status = data?.status ?? data?.request?.status;
        if (status === 200 && !data?.data?.errorMessage) {
          Success("success", "Bank Details Saved Successfully");
        } else {
          const errMsg =
            data?.data?.errorMessage ||
            data?.response?.data?.errorMessage ||
            "Failed to save bank details";
          WarningBackendApi("warning", errMsg);
        }
      } catch (err) {
        const errMsg =
          err?.response?.data?.errorMessage ||
          err?.message ||
          "Failed to save bank details";
        WarningBackendApi("warning", errMsg);
      } finally {
        setSavingBankDetails(false);
      }
    }
  };

  const handleNomineeclick = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    const currentNominee = { ...nomineeDetails };

    const userEmail = (
      userProfile.email ||
      reduxStoreData?.email ||
      dashboarddata.profileData?.data?.email ||
      sessionStorage.getItem("email") ||
      ""
    ).trim().toLowerCase();

    const userMobile = (
      userProfile.mobileNumber ||
      reduxStoreData?.mobileNumber ||
      dashboarddata.profileData?.data?.mobileNumber ||
      sessionStorage.getItem("mobileNumber") ||
      ""
    ).replace(/\D/g, "").slice(-10);

    const userAccount = (
      bankaccountprofile.accountNumber ||
      dashboarddata.profileData?.data?.accountNumber ||
      ""
    ).replace(/\D/g, "");

    const userFullName = `${userProfile.firstName || ""} ${userProfile.lastName || ""}`
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();

    let nomineeNameerror = "";
    const nameVal = (currentNominee.nomineeName || "").trim();
    if (!nameVal) {
      nomineeNameerror = "Enter the Nominee Name";
    } else if (/\d/.test(nameVal)) {
      nomineeNameerror = "Enter characters only!";
    } else if (userFullName && nameVal.toLowerCase() === userFullName) {
      nomineeNameerror = "Nominee name must be different from your name";
    }

    let relationerror = "";
    const relVal = (currentNominee.relation || "").trim();
    if (!relVal) {
      relationerror = "Enter the Relation";
    } else if (/\d/.test(relVal)) {
      relationerror = "Enter characters only!";
    }

    let nomineeEmaileeror = "";
    const emailVal = (currentNominee.nomineeEmail || "").trim();
    if (!emailVal) {
      nomineeEmaileeror = "Enter the Nominee Email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nomineeEmaileeror = "Enter valid Email address";
    } else if (userEmail && emailVal.toLowerCase() === userEmail) {
      nomineeEmaileeror = "Please provide nominee email ID, not your own email ID.";
    }

    let nomineeMobileerror = "";
    const mobileVal = (currentNominee.nomineeMobile || "").trim();
    if (!mobileVal) {
      nomineeMobileerror = "Enter the Nominee Mobile Number";
    } else if (mobileVal.length !== 10 || !/^\d{10}$/.test(mobileVal)) {
      nomineeMobileerror = "Enter 10 Digits Mobile Number";
    } else if (userMobile && mobileVal === userMobile) {
      nomineeMobileerror = "Nominee mobile number must be different from your mobile number";
    }

    let accountNoerror = "";
    const accVal = (currentNominee.accountNo || "").trim();
    if (!accVal) {
      accountNoerror = "Enter the Nominee Account No";
    } else if (!/^\d{9,18}$/.test(accVal)) {
      accountNoerror = "Enter valid Account Number";
    } else if (userAccount && accVal === userAccount) {
      accountNoerror = "Nominee account number must be different from your account number";
    }

    let nomineeIfscerror = "";
    const ifscVal = (currentNominee.nomineeIfsc || "").trim().toUpperCase();
    if (!ifscVal) {
      nomineeIfscerror = "Enter the IFSC Code";
    } else if (ifscVal.length !== 11) {
      nomineeIfscerror = "Please enter valid IFSC code";
    }

    let bankerror = "";
    const bankVal = (currentNominee.bank || "").trim();
    if (!bankVal) {
      bankerror = "Enter the Bank Name";
    } else if (/\d/.test(bankVal)) {
      bankerror = "Enter characters only!";
    }

    let nomineecityerror = "";
    const cityVal = (currentNominee.nomineecity || "").trim();
    if (!cityVal) {
      nomineecityerror = "Enter the City";
    } else if (/\d/.test(cityVal)) {
      nomineecityerror = "Enter characters only!";
    }

    let brancherror = "";
    const branchVal = (currentNominee.branch || "").trim();
    if (!branchVal) {
      brancherror = "Enter the Branch Name";
    } else if (/\d/.test(branchVal)) {
      brancherror = "Enter characters only!";
    }

    setnomineeDetails((prev) => ({
      ...prev,
      nomineeNameerror,
      relationerror,
      nomineeEmaileeror,
      nomineeMobileerror,
      accountNoerror,
      nomineeIfscerror,
      bankerror,
      nomineecityerror,
      brancherror,
    }));

    if (
      nomineeNameerror ||
      relationerror ||
      nomineeEmaileeror ||
      nomineeMobileerror ||
      accountNoerror ||
      nomineeIfscerror ||
      bankerror ||
      nomineecityerror ||
      brancherror
    ) {
      if (
        nomineeEmaileeror ===
        "Please provide nominee email ID, not your own email ID."
      ) {
        WarningBackendApi("warning", nomineeEmaileeror);
      }
      return;
    }

    try {
      const data = await savenomineeDeatailsApi(currentNominee);

      const isHttpSuccess =
        data?.status === 200 || data?.request?.status === 200;
      const resData = data?.data;

      if (isHttpSuccess && resData) {
        // Backend returns error message inside HTTP 200 response
        // e.g. { "userId": null, "emial": null, ..., "errorMessage": "Please provide nominee email ID, not your own email ID." }
        if (resData.errorMessage) {
          WarningBackendApi("warning", resData.errorMessage);
          if (
            typeof resData.errorMessage === "string" &&
            resData.errorMessage.toLowerCase().includes("email")
          ) {
            setnomineeDetails((prev) => ({
              ...prev,
              nomineeEmaileeror: resData.errorMessage,
            }));
          }
          return;
        }

        if (
          resData.errorCode &&
          resData.errorCode !== "200" &&
          resData.errorCode !== 200
        ) {
          WarningBackendApi(
            "warning",
            resData.errorMessage || "Failed to save nominee details"
          );
          return;
        }

        Success("success", "Nominee Details Saved Successfully");

        // Reload nominee details to keep state updated
        loadlendernomineeDetails()
          .then((nomRes) => {
            if (
              (nomRes?.status === 200 || nomRes?.request?.status === 200) &&
              nomRes?.data &&
              !nomRes.data.errorMessage
            ) {
              setnomineeDetails((prev) => ({
                ...prev,
                nomineeName: nomRes.data.name || "",
                relation: nomRes.data.relation || "",
                nomineeEmail: nomRes.data.emial || nomRes.data.email || "",
                nomineeMobile: nomRes.data.mobileNumber || "",
                accountNo: nomRes.data.accountNumber || "",
                nomineeIfsc: nomRes.data.ifscCode || "",
                bank: nomRes.data.bankName || "",
                branch: nomRes.data.branchName || "",
                nomineecity: nomRes.data.city || "",
              }));
            }
          })
          .catch(() => {});
      } else {
        const errorMsg =
          data?.response?.data?.errorMessage ||
          data?.response?.data?.message ||
          data?.data?.errorMessage ||
          data?.message ||
          "Failed to save nominee details";
        WarningBackendApi("warning", errorMsg);
        if (
          typeof errorMsg === "string" &&
          errorMsg.toLowerCase().includes("email")
        ) {
          setnomineeDetails((prev) => ({
            ...prev,
            nomineeEmaileeror: errorMsg,
          }));
        }
      }
    } catch (err) {
      const errorMsg =
        err?.response?.data?.errorMessage ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to save nominee details";
      WarningBackendApi("warning", errorMsg);
    }
  };
  // const submitNomineeDetails = (event) => {
  //   event.preventDefault();
  //   if (nomineeDetails.isdeatail == true) {
  //     const response = savenomineeDeatailsApi(nomineeDetails);
  //     response.then((data) => {
  //       if (data.request.status == 200) {
  //         Success("success", "Nominee Details Save Successfully");
  //       } else if (data.response.data.errorCode != "200") {
  //         // WarningBackendApi("warning", data.response.data.errorMessage);
  //         toastrSuccess(data.response.data.errorMessage, "top-right")
  //       }
  //     });
  //   } else {
  //     // WarningBackendApi("warning");
  //     toastrSuccess(data.response.data.errorMessage, "top-right")
  //   }
  // };

  const verifybankAccountCashfree = () => {
    setBankaccountProfile((bankaccountprofile) => ({
      ...bankaccountprofile,
      nameAtBankerror:
        bankaccountprofile.nameAtBank === "" ||

          bankaccountprofile.nameAtBank === null ? "Enter the Name" : "",
      moblieNumbererror:
        bankaccountprofile.moblieNumber === "" ||
          bankaccountprofile.moblieNumber === null ||
          bankaccountprofile.moblieNumber.length !== 10
          ? "Enter 10 Digits Mobile Number "
          : "",
      accountNumbererror:
        bankaccountprofile.accountNumber === "" ||
          bankaccountprofile.accountNumber === null
          ? "Enter the Account Number"
          : "",
      confirmAccountNumbererror:
        bankaccountprofile.confirmAccountNumber === "" ||
          bankaccountprofile.confirmAccountNumber !==
          bankaccountprofile.accountNumber
          ? "Enter the Confirm Account Number"
          : "",
      ifscCodeerror:
        bankaccountprofile.ifscCode === ""
          ? "Enter the IFSC Code"
          : bankaccountprofile.ifscCode?.length === 11
          ? ""
          : "Please enter valid IFSC code",
      bankNameerror:
        bankaccountprofile.bankName === ""
          || bankaccountprofile.bankName === null ? "Enter the Bank Name" : "",
      branchNameerror:
        bankaccountprofile.branchName === ""
          || bankaccountprofile.branchName === null ? "Enter the Branch Name" : "",
      bankCityerror:
        bankaccountprofile.bankCity === ""
          || bankaccountprofile.bankCity === null ? "Enter the City" : "",
    }));

    // if (
    //   bankaccountprofile.moblieNumber !== null &&
    //   bankaccountprofile.moblieNumber !== "" &&
    //   bankaccountprofile.accountNumber !== null &&
    //   bankaccountprofile.accountNumber !== "" &&
    //   bankaccountprofile.confirmAccountNumber !== null &&
    //   bankaccountprofile.confirmAccountNumber !== "" &&
    //   bankaccountprofile.ifscCode !== null &&
    //   bankaccountprofile.ifscCode !== "" &&
    //   bankaccountprofile.bankName !== null &&
    //   bankaccountprofile.bankName !== "" &&
    //   bankaccountprofile.branchName !== null &&
    //   bankaccountprofile.branchName !== "" &&
    //   bankaccountprofile.confirmAccountNumbererror === "" &&
    //   bankaccountprofile.moblieNumber.length === 10 &&
    //   bankaccountprofile.bankCity !== null &&
    //   bankaccountprofile.bankCity !== ""
    // ) {
    //   const response = verifyBankAccountAndIfsc(bankaccountprofile);
    //   response.then((data) => {
    //     if (data.request.status == 200) {
    //       if (data.data.status == "SUCCESS") {
    //         setdashboarddata({
    //           ...dashboarddata,
    //           verifyotpText: "Verifed IFSC",
    //           // submitbankdeatail: true,
    //           sendotpbtn: true,
    //         });

    //         setBankaccountProfile({
    //           ...bankaccountprofile,
    //           nameAtBank: data.data.data.nameAtBank,
    //           bankName: data.data.data.bankName,
    //           bankCity: data.data.data.city,
    //           branchName: data.data.data.branch,
    //         });
    //         toastrSuccess("Verifed BankAccount Ifsc");
    //       } else {
    //         WarningBackendApi("warning", data.data.message);
    //       }
    //     } else if (data.response.data.errorCode != "200") {
    //       WarningBackendApi("warning", data.response.data.errorMessage);
    //     }
    //   });
    // } else {
    // }
  };




  const verifyBankAccountAndIfscapi = async () => {
    const accNum = (bankaccountprofile.accountNumber || "").trim();
    const confirmAcc = (bankaccountprofile.confirmAccountNumber || "").trim();
    const ifsc = (bankaccountprofile.ifscCode || "").trim().toUpperCase();

    const accountNumbererror = !accNum ? "Enter the Account Number" : "";
    const confirmAccountNumbererror = !confirmAcc
      ? "Enter the Confirm Account Number"
      : confirmAcc !== accNum
      ? "Account numbers do not match!"
      : "";
    const ifscCodeerror = !ifsc
      ? "Enter the IFSC Code"
      : ifsc.length !== 11
      ? "Please enter valid IFSC code"
      : "";

    if (accountNumbererror || confirmAccountNumbererror || ifscCodeerror) {
      setBankaccountProfile((prev) => ({
        ...prev,
        accountNumbererror,
        confirmAccountNumbererror,
        ifscCodeerror,
      }));
      return;
    }

    setVerifyingIfsc(true);
    try {
      const data = await verifyBankAccountAndIfsc({
        ...bankaccountprofile,
        accountNumber: accNum,
        ifscCode: ifsc,
      });
      const status = data?.status ?? data?.request?.status;

      if (status === 200 && data?.data) {
        if (
          data.data.accountStatus === "VALID" &&
          data.data.accountStatusCode === "ACCOUNT_IS_VALID"
        ) {
          setBankaccountProfile((prevProfile) => ({
            ...prevProfile,
            nameAtBank: data.data.nameAtBank || "",
            bankCity: data.data.city || "",
            bankName: data.data.bankName || "",
            branchName: data.data.branch || "",
            accountStatusCode: data.data.accountStatusCode,
            ifscCodeerror: "",
          }));
          Success("Success", "Bank Details Verified Successfully");
        } else {
          const failMsg =
            data.data.message ||
            data.data.errorMessage ||
            "Invalid Account Number or IFSC Code";
          setBankaccountProfile((prevProfile) => ({
            ...prevProfile,
            ifscCodeerror: failMsg,
            accountStatusCode: data.data.accountStatusCode || "",
          }));
          WarningBackendApi("Warning", failMsg);
        }
      } else {
        const errMsg =
          data?.response?.data?.errorMessage ||
          data?.data?.errorMessage ||
          "Unable to verify bank account and IFSC";
        WarningBackendApi("warning", errMsg);
      }
    } catch (error) {
      console.error("Error verifying bank account and IFSC:", error);
      const errMsg =
        error?.response?.data?.errorMessage ||
        error?.message ||
        "Unable to verify bank account and IFSC";
      WarningBackendApi("warning", errMsg);
    } finally {
      setVerifyingIfsc(false);
    }
  };



  useEffect(() => {
    const inputDate = moment(
      userProfile.dob,
      ["DD/MM/YYYY", "YYYY-MM-DD"],
      true
    );

    // Calculate the minimum date for someone to be 18 years old
    const minDate = moment().subtract(18, "years");

    // Check if the input date is valid and the user is at least 18 years old
    setUserProfile((prevProfile) => {
      if (inputDate.isValid() && inputDate.isSameOrBefore(minDate)) {
        return {
          ...prevProfile,
          doberror: "", // Clear error message
        };
      } else {
        return {
          ...prevProfile,
          doberror: "You must be at least 18 years old",
        };
      }
    });
  }, [userProfile.dob]);
  const handlefileupload = (event) => {
    const response = uploadkyc(event);
    response
      .then((data) => {
        if (data && data.request && data.request.status === 200) {
          setKyc((prevKyc) => ({
            ...prevKyc,
            isValid: !prevKyc.isValid,
          }));
          Success("success", `${event.target.name} Uploaded Successfully`);
        } else if (
          data &&
          data.response &&
          data.response.data &&
          data.response.data.errorCode !== "200"
        ) {
          WarningBackendApi("warning", data.response.data.errorMessage);
          // toastrSuccess(data.response.data.errorMessage, "top-right")

        } else {
        }
      })
      .catch((error) => {
        console.error("Error during file upload:", error);
      });
  };

  useEffect(() => {
    // Check state for numbers
    if (/\d/.test(userProfile.state)) {
      setUserProfile((prevProfile) => ({
        ...prevProfile,
        stateerror: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevProfile) => ({
        ...prevProfile,
        stateerror: "",
      }));
    }

    // Check city for numbers
    if (/\d/.test(userProfile.city)) {
      setUserProfile((prevProfile) => ({
        ...prevProfile,
        cityerror: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevProfile) => ({
        ...prevProfile,
        cityerror: "",
      }));
    }

    if (/\d/.test(nomineeDetails.nomineeName)) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        nomineeNameerror: "Enter characters only!",
      }));
    } else if (nomineeDetails.nomineeNameerror === "Enter characters only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        nomineeNameerror: "",
      }));
    }

    if (/\d/.test(nomineeDetails.relation)) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        relationerror: "Enter characters only!",
      }));
    } else if (nomineeDetails.relationerror === "Enter characters only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        relationerror: "",
      }));
    }

    if (/\d/.test(nomineeDetails.bank)) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        bankerror: "Enter characters only!",
      }));
    } else if (nomineeDetails.bankerror === "Enter characters only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        bankerror: "",
      }));
    }

    if (/\d/.test(nomineeDetails.nomineecity)) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        nomineecityerror: "Enter characters only!",
      }));
    } else if (nomineeDetails.nomineecityerror === "Enter characters only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        nomineecityerror: "",
      }));
    }

    if (/\d/.test(userProfile.lastName)) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        lastNamerror: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        lastNamerror: "",
      }));
    }

    if (
      /^\d+$/.test(userProfile.mobileNumber) ||
      userProfile.mobileNumber === "" ||
      userProfile.mobileNumber === null
    ) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        mobileNumbererror: "",
      }));
    } else {
      // setUserProfile((prevDetails) => ({
      //   ...prevDetails,

      //   mobileNumbererror: "Enter digits only!",
      // }));
    }

    if (
      /^\d+$/.test(userProfile.whatsAppNumber) ||
      userProfile.whatsAppNumber === "" ||
      userProfile.whatsAppNumber === null
    ) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        whatsAppNumbererror: "",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,

        whatsAppNumbererror: "Enter digits only!",
      }));
    }
    if (
      /^\d+$/.test(userProfile.aadharNumber) ||
      userProfile.aadharNumber === "" ||
      userProfile.aadharNumber === null
    ) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        aadhaarNumbererror: "",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,

        aadhaarNumbererror: "Enter digits only!",
      }));
    }

    if (/\d/.test(userProfile.fatherName)) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        fatherNameerror: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        fatherNameerror: "",
      }));
    }

    if (/\d/.test(userProfile.city)) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        cityer: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        cityer: "",
      }));
    }

    if (/\d/.test(bankaccountprofile.bankCity)) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        bankCityerror: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        bankCityerror: "",
      }));
    }

    if (/\d/.test(bankaccountprofile.branchName)) {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        branchNameerror: "Enter characters only!",
      }));
    } else {
      setUserProfile((prevDetails) => ({
        ...prevDetails,
        branchNameerror: "",
      }));
    }

    if (
      nomineeDetails.nomineeMobile &&
      !/^\d+$/.test(nomineeDetails.nomineeMobile)
    ) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        nomineeMobileerror: "Enter digits only!",
      }));
    } else if (nomineeDetails.nomineeMobileerror === "Enter digits only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        nomineeMobileerror: "",
      }));
    }

    if (
      nomineeDetails.accountNo &&
      !/^\d+$/.test(nomineeDetails.accountNo)
    ) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        accountNoerror: "Enter digits only!",
      }));
    } else if (nomineeDetails.accountNoerror === "Enter digits only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        accountNoerror: "",
      }));
    }

    if (
      /^\d+$/.test(bankaccountprofile.moblieNumber) ||
      bankaccountprofile.moblieNumber === "" ||
      bankaccountprofile.moblieNumber === null
    ) {
      setBankaccountProfile((prevDetails) => ({
        ...prevDetails,
        moblieNumbererror: "",
      }));
    } else {
      setBankaccountProfile((prevDetails) => ({
        ...prevDetails,
        moblieNumbererror: "Enter digits only!",
      }));
    }

    if (/\d/.test(bankaccountprofile.bankCity)) {
      setBankaccountProfile((prevDetails) => ({
        ...prevDetails,
        bankCityerror: "Enter characters only!",
      }));
    } else {
      setBankaccountProfile((prevDetails) => ({
        ...prevDetails,
        bankCityerror: "",
      }));
    }

    if (/\d/.test(nomineeDetails.branch)) {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        brancherror: "Enter characters only!",
      }));
    } else if (nomineeDetails.brancherror === "Enter characters only!") {
      setnomineeDetails((prevDetails) => ({
        ...prevDetails,
        brancherror: "",
      }));
    }
  }, [
    userProfile.state,
    userProfile.lastName,
    userProfile.aadharNumber,
    userProfile.fatherName,
    userProfile.city,
    nomineeDetails.nomineeName,
    nomineeDetails.relation,
    bankaccountprofile.moblieNumber,
    userProfile.whatsAppNumber,
    nomineeDetails.accountNo,
    nomineeDetails.bank,
    nomineeDetails.nomineecity,
    userProfile.mobileNumber,
    nomineeDetails.nomineeMobile,
    nomineeDetails.branch,
    nomineeDetails.accountNo,
    bankaccountprofile.bankCity,
    bankaccountprofile.branchName,
  ]);

  const handlechange = (event) => {
    const { name, value } = event.target;

    if (name === "pinCode") {
      // Validate input to allow only numeric characters
      const numericValue = value.replace(/\D/g, ""); // Remove non-numeric characters
      // Limit the input to 6 digits
      const updatedValue = numericValue.slice(0, 6);
      if (updatedValue.length !== 6) {
        // Check against the expected length of 6 digits
        setUserProfile({
          ...userProfile,
          pinCodeError: "PIN code must be exactly 6 digits long",
          [name]: updatedValue,
        });
        return; // Exit the function early to prevent setting state again
      }

      // Only proceed with API call if pin code is exactly 6 digits long
    }

    // Calculate today's date
    const today = new Date();

    // Calculate the minimum date for someone to be 18 years old
    const minDate = new Date(
      today.getFullYear() - 18,
      today.getMonth(),
      today.getDate()
    );

    // Convert the input value to a Date object
    const inputDate = new Date(value);

    // Check if the input date is valid and the user is at least 18 years old
    if (!isNaN(inputDate.getTime()) && inputDate <= minDate) {
      setUserProfile({
        ...userProfile,
        [name]: value,
        doberror: "", // Clear error message
      });
    } else {
      setUserProfile({
        ...userProfile,
        [name]: value,
        doberror: "You must be at least 18 years old",
      });
    }

    setUserProfile({
      ...userProfile,
      [name]: value,
    });
  };

  const handlePaste = (event) => {
    event.preventDefault();
    // alert('Copying and pasting is disabled for this field.');
    setnomineeDetails({
      ...nomineeDetails,
      copyerror: "Copying and pasting is disabled for this field.",
    });
  };

  const handleCopy = (event) => {
    event.preventDefault();
    // alert('Copying and pasting is disabled for this field.');
    setnomineeDetails({
      ...nomineeDetails,
      copyerror: "Copying and pasting is disabled for this field.",
    });
  };

    const triggersavingGoogleCordinates = async (userId) => {
    try {
      await axios.post(
        `${base_url}savingGoogleCordinates`,
        {
          userId: String(userId),
        },
        {
          headers: {
            accessToken: sessionStorage.getItem("accessToken"),
          },
        },
      );
    } catch (error) {
      // Silent background call - no user popup required.
      console.log("savingGoogleCordinates api failed", error);
    }
  };

  const handleprofileUpdate = () => {
    setUserProfile({
      ...userProfile,
      cityer: userProfile.city === "" || userProfile.city === null ? "Please enter the city" : "",
      doberror: userProfile.dob === "" ? "Please enter the dob" : "",
      fatherNameerror:
        userProfile.fatherName === "" || userProfile.fatherName === null ? "Please enter the father Name" : "",
      firstNamrror:
        userProfile.firstName === "" || userProfile.firstName === null ? "Please enter the first Name" : "",
      panNumbererror:
        userProfile.panNumber === "" || userProfile.panNumber === null
          ? "Please enter the panNumber"
          : userProfile.panNumber.length !== 10
          ? "Invalid PanNumber"
          : "",

      permanentAddresserror:
        userProfile.permanentAddress === "" || userProfile.permanentAddress === null
          ? "Please enter the Residence Address"
          : "",
      pinCodeerror:
        userProfile.pinCode === "" || userProfile.pinCode === null ? "Please enter the Pincode" : "",
      stateerror: userProfile.state === "" || userProfile.state === null ? "Please enter the State" : "",
      whatsAppNumbererror:
        userProfile.whatsAppNumber === "" ||
          userProfile.whatsAppNumber === null ||
          userProfile.whatsAppNumber.length < 10
          ? " WhatsApp Number should be 10 digits"
          : "",

      mobileNumbererror:
        userProfile.mobileNumber === "" || userProfile.mobileNumber.length < 10
          ? " MobileNumber should be 10 digits"
          : "",
      emailerror: userProfile.email === "" || userProfile.email === null ? "Please enter the Email" : "",
    });

    if (
      userProfile.email !== null &&
      userProfile.email !== "" &&
      userProfile.firstName !== null &&
      userProfile.firstName !== "" &&
      userProfile.doberror === "" &&
      userProfile.mobileNumber !== null &&
      userProfile.mobileNumber !== "" &&
      userProfile.mobileNumber.length >= 10 &&
      userProfile.whatsAppNumber !== null &&
      userProfile.whatsAppNumber !== "" &&
      userProfile.pinCode !== null &&
      userProfile.pinCode !== "" &&
      userProfile.fatherName !== null &&
      userProfile.permanentAddress !== null &&
      userProfile.permanentAddress !== "" &&
      userProfile.whatsAppNumber.length >= 10 &&
      userProfile.fatherName !== "" &&
      userProfile.state !== null &&
      userProfile.state !== "" &&
      userProfile.panNumber !== null &&
      userProfile.panNumber !== "" &&
      userProfile.panNumber.length === 10 &&
      userProfile.city !== null &&
      userProfile.city !== ""
    ) {
      const response = profileupadate(userProfile);
      response.then((data) => {
        if (data.request.status === 200) {
          Success("success", "Personal Details Saved Successfully");
          triggersavingGoogleCordinates(data.data.userId);
        } else if (data.response.data.errorCode !== "200") {
          WarningBackendApi("warning", data.response.data.errorMessage);
          // toastrSuccess(data.response.data.errorMessage, "top-right")

        }
      });
    } else {
      // console.log(  userProfile.email ,
      //   userProfile.email ,
      //   userProfile.firstName ,
      //   userProfile.firstName ,
      //   userProfile.doberror ,
      //   userProfile.mobileNumber ,
      //   userProfile.mobileNumber ,
      //   userProfile.mobileNumber.length ,
      //   userProfile.whatsAppNumber ,
      //   userProfile.whatsAppNumber ,
      //   userProfile.pinCode ,
      //   userProfile.pinCode ,
      //   userProfile.fatherName ,
      //   userProfile.whatsAppNumber.length ,
      //   userProfile.fatherName,
      //   userProfile.state ,
      //   userProfile.state ,
      //   userProfile.panNumber ,
      //   userProfile.panNumber,
      //   userProfile.address ,
      //   userProfile.address ,
      //   userProfile.city ,
      //   userProfile.city)
      // toastrWarning("fill the mandatory fields");
    }
  };

  const sendotp = async () => {
    verifybankAccountCashfree();
    setBankaccountProfile((prev) => ({
      ...prev,
      moblieNumbererror:
        prev.moblieNumber === "" ||
        prev.moblieNumber === null ||
        prev.moblieNumber.length !== 10
          ? "Enter 10 Digit Mobile Number "
          : "",
    }));

    if (
      bankaccountprofile.moblieNumber !== null &&
      bankaccountprofile.moblieNumber !== "" &&
      bankaccountprofile.moblieNumber.length === 10 &&
      bankaccountprofile.accountNumber !== null &&
      bankaccountprofile.ifscCode?.length === 11 &&
      bankaccountprofile.nameAtBank !== "" &&
      bankaccountprofile.nameAtBank !== null &&
      bankaccountprofile.accountNumber !== "" &&
      bankaccountprofile.confirmAccountNumber !== null &&
      bankaccountprofile.confirmAccountNumber !== "" &&
      bankaccountprofile.ifscCode !== null &&
      bankaccountprofile.ifscCode !== "" &&
      bankaccountprofile.bankName !== null &&
      bankaccountprofile.bankName !== "" &&
      bankaccountprofile.branchName !== null &&
      bankaccountprofile.branchName !== "" &&
      bankaccountprofile.confirmAccountNumbererror === "" &&
      bankaccountprofile.bankCity !== null &&
      bankaccountprofile.bankCity !== ""
    ) {
      setSendingBankOtp(true);
      try {
        const response = await sendMoblieOtp(bankaccountprofile);
        const status = response?.status ?? response?.request?.status;
        if (status === 200 && response?.data?.mobileOtpSession) {
          setdashboarddata((prev) => ({
            ...prev,
            sendotpbtn: true,
            verifyotp: true,
            sendotpbtnText: "ReSend OTP",
            sendOtpsession: response.data.mobileOtpSession,
            isValid: true,
            submitbankdeatail: true,
          }));

          setBankaccountProfile((prev) => ({
            ...prev,
            mobileOtpSession: response.data.mobileOtpSession,
          }));

          toastrSuccess("Otp Sent Successfully!", "top-right");
        } else {
          const errMsg =
            response?.response?.data?.errorMessage ||
            response?.data?.errorMessage ||
            "Failed to send OTP";
          toastrWarning(errMsg);
        }
      } catch (err) {
        const errMsg =
          err?.response?.data?.errorMessage ||
          err?.message ||
          "Failed to send OTP";
        toastrWarning(errMsg);
      } finally {
        setSendingBankOtp(false);
      }
    }
  };

  useEffect(() => {
    if (userProfile?.pinCode?.length === 6) {
      const response = handlepincodeapicall(userProfile.pinCode);
      response
        .then((data) => {
          if (data.request.status === 200 && data.data !== "") {
            setUserProfile((prev) => ({
              ...prev,
              state: data.data.state,
              city: data.data.city,
            }));
          }
        })
        .catch((error) => {
          // Handle error if necessary
        });
    }
  }, [userProfile.pinCode]);
  const [activeTab, setActiveTab] = useState("About");
  const tabRefs = useRef({});

  const PROFILE_TABS = [
    { key: "About", label: "About", icon: "fa-regular fa-address-card", panelId: "per_details_tab", tabId: "lpf-tab-about" },
    { key: "Personal", label: "Profile Details", icon: "fa-regular fa-user", panelId: "profile_tab", tabId: "lpf-tab-personal" },
    { key: "Bank", label: "Bank Account Details", icon: "fa-solid fa-building-columns", panelId: "bankAccount_tab", tabId: "lpf-tab-bank" },
    { key: "Nominee", label: "Nominee", icon: "fa-solid fa-user-plus", panelId: "nominee_tab", tabId: "lpf-tab-nominee" },
    { key: "Kyc", label: "Upload KYC", icon: "fa-solid fa-upload", panelId: "uploadKyc_tab", tabId: "lpf-tab-kyc" },
    { key: "whatapp1", label: "Update Your Number", icon: "fa fa-whatsapp", panelId: "whatapp1", tabId: "lpf-tab-whatsapp" },
  ];

  const openTheActiveTabs = (type) => {
    setActiveTab(type);
    const el = tabRefs.current[type];
    if (el?.scrollIntoView) {
      el.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % PROFILE_TABS.length;
    else if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + PROFILE_TABS.length) % PROFILE_TABS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = PROFILE_TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      const targetTab = PROFILE_TABS[nextIndex];
      openTheActiveTabs(targetTab.key);
      tabRefs.current[targetTab.key]?.focus();
    }
  };

  const profileCompleteness = useMemo(() => {
    const checks = [
      Boolean(userProfile.firstName || reduxStoreData?.firstName),
      Boolean(userProfile.dob || reduxStoreData?.dob),
      Boolean(userProfile.panNumber),
      Boolean(userProfile.mobileNumber || reduxStoreData?.mobileNumber),
      Boolean(userProfile.email || reduxStoreData?.email),
      Boolean(userProfile.city || reduxStoreData?.city),
      Boolean(bankaccountprofile.accountNumber && bankaccountprofile.ifscCode),
      Boolean(nomineeDetails.nomineeName && nomineeDetails.accountNo),
      Boolean(kyc.PanCard && kyc.PanCard.fileName),
      Boolean(kyc.CHEQUELEAF && kyc.CHEQUELEAF.fileName),
      Boolean(kyc.aadhar && kyc.aadhar.fileName),
    ];
    const done = checks.filter(Boolean).length;
    const pct = Math.round((done / checks.length) * 100);
    const kycMissing =
      !(kyc.PanCard && kyc.PanCard.fileName) ||
      !(kyc.CHEQUELEAF && kyc.CHEQUELEAF.fileName) ||
      !(kyc.aadhar && kyc.aadhar.fileName);
    return { pct, kycMissing };
  }, [userProfile, reduxStoreData, bankaccountprofile, nomineeDetails, kyc]);

  useEffect(() => {
    loadlendernomineeDetails()
      .then((data) => {
        if (
          (data?.status === 200 || data?.request?.status === 200) &&
          data?.data &&
          !data.data.errorMessage
        ) {
          setnomineeDetails((prev) => ({
            ...prev,
            nomineeName: data.data.name == null ? "" : data.data.name,
            relation: data.data.relation == null ? "" : data.data.relation,
            nomineeEmail:
              data.data.emial != null
                ? data.data.emial
                : data.data.email != null
                ? data.data.email
                : "",
            nomineeMobile:
              data.data.mobileNumber == null ? "" : data.data.mobileNumber,
            accountNo:
              data.data.accountNumber == null ? "" : data.data.accountNumber,
            nomineeIfsc: data.data.ifscCode == null ? "" : data.data.ifscCode,
            bank: data.data.bankName == null ? "" : data.data.bankName,
            branch: data.data.branchName == null ? "" : data.data.branchName,
            nomineecity: data.data.city == null ? "" : data.data.city,
          }));
        }
      })
      .catch((error) => {
        console.error("Error loading nominee details:", error);
      });
  }, []);

  useEffect(() => {
    getUserDetails().then((data) => {
      localStorage.setItem("userType", data.data.userDisplayId);
      setdashboarddata((prev) => ({
        ...prev,
        profileData: data,
      }));
      setUserProfile((prev) => ({
        ...prev,
        address: data.data.address,
        city: data.data.city,
        dob: data.data.dob,
        facebookUrl: data.data.urlsDto?.faceBookUrl,
        fatherName: data.data.fatherName,
        firstName: data.data.firstName,
        lastName: data.data.lastName,
        linkedinUrl: data.data.urlsDto?.linkdinUrl,
        locality: data.data.locality,
        middleName: data.data.middleName,
        panNumber: data.data.panNumber,
        permanentAddress: data.data.permanentAddress,
        pinCode: data.data.pinCode,
        state: data.data.state,
        twitterUrl: data.data.urlsDto?.twitterUrl,
        whatsAppNumber: data.data.whatsAppNumber,
        aadharNumber: data.data.aadharNumber,
        mobileNumber: data.data.mobileNumber,
        email: data.data.email,
      }));
      setBankaccountProfile((prev) => ({
        ...prev,
        accountNumber: data.data.accountNumber,
        bankAddress: data.data.bankAddress,
        bankName: data.data.bankName,
        branchName: data.data.branchName,
        confirmAccountNumber: data.data.accountNumber,
        ifscCode: data.data.ifscCode,
        nameAtBank: data.data.userName,
        bankCity: data.data.bankAddress,
        moblieNumber: data.data.mobileNumber,
      }));
    });
  }, []);

  useEffect(() => {
    const fetchApiData1 = () => {
      return getPanDoc();
    };
    const fetchApiData2 = () => {
      return getdataPassport();
    };
    const fetchApiData3 = () => {
      return getdatachequeLeaf();
    };
    const fetchApiData4 = () => {
      return getdataDrivingLicence();
    };
    const fetchApiData5 = () => {
      return getdataVoterId();
    };
    const fetchApiData6 = () => {
      return getdataAadhar();
    };

    Promise.allSettled([
      fetchApiData1(),
      fetchApiData2(),
      fetchApiData3(),
      fetchApiData4(),
      fetchApiData5(),
      fetchApiData6(),
    ])
      .then((responses) => {
        console.log(responses[0].value.data);
        setKyc((prev) => ({
          ...prev,
          PanCard: responses[0].value.data,
          Passport: responses[1].value.data,
          CHEQUELEAF: responses[2].value.data,
          DRIVINGLICENCE: responses[3].value.data,
          VOTERID: responses[4].value.data,
          aadhar: responses[5].value.data,
        }));
      })
      .catch((error) => { });
  }, [kyc.isValid]);

  const hasBankDetails = Boolean(bankaccountprofile.accountNumber);
  const hasKycVerified = Boolean(
    kyc.PanCard &&
      kyc.PanCard.fileName &&
      kyc.CHEQUELEAF &&
      kyc.CHEQUELEAF.fileName &&
      kyc.aadhar &&
      kyc.aadhar.fileName
  );
  const hasNominee = Boolean(nomineeDetails.nomineeName);

  const heroName = reduxStoreData?.length
    ? reduxStoreData.firstName
    : dashboarddata.profileData !== null
    ? dashboarddata.profileData.data.firstName
    : "";
  const heroUserId = reduxStoreData?.length
    ? reduxStoreData.userId
    : dashboarddata.profileData !== null
    ? dashboarddata.profileData.data.userId
    : "LR18";
  const heroGroupName = reduxStoreData?.length
    ? reduxStoreData.groupName
    : dashboarddata.profileData !== null
    ? dashboarddata.profileData.data.groupName
    : "NewLender";
  const heroCity = reduxStoreData?.length
    ? reduxStoreData.city
    : dashboarddata.profileData !== null
    ? dashboarddata.profileData.data.city
    : "";
  const heroAddress = reduxStoreData?.length
    ? reduxStoreData.address
    : dashboarddata.profileData !== null
    ? dashboarddata.profileData.data.address
    : "";

  return (
    <>
      <div className="main-wrapper">
        {/* Header */}
        <Header />

        {/* Sidebar */}
        <SideBar />

        {/* Page Wrapper */}
        <div className="page-wrapper lpf-page">
          <div className="content container-fluid lpf-content">
            {/* Top Hero Profile Header Card */}
            <section className="lpf-hero-card" aria-label="Profile overview">
              <div className="lpf-hero-left">
                <div className="lpf-avatar-box">
                  <img
                    className="lpf-avatar-img"
                    alt="User"
                    src="https://cdn3.iconfinder.com/data/icons/avatars-flat/33/man_5-512.png"
                  />
                </div>
                <div className="lpf-hero-identity">
                  <h3 className="lpf-hero-name">{heroName || "Lender Profile"}</h3>
                  <p className="lpf-hero-sub">
                    LR{heroUserId}, {heroGroupName}
                  </p>
                  <div className="lpf-hero-meta-row">
                    {(heroCity || heroAddress) && (
                      <span className="lpf-hero-meta-item">
                        <i className="fas fa-map-marker-alt" aria-hidden="true" />
                        <span>
                          {heroCity}
                          {heroAddress ? (heroCity ? ` · ${heroAddress}` : heroAddress) : ""}
                        </span>
                      </span>
                    )}
                    {reduxStoreData?.groupName !== "NewLender" &&
                    reduxStoreDataDashboard?.validityDate !== null &&
                    reduxStoreDataDashboard?.validityDate !== undefined ? (
                      <span className="lpf-hero-meta-item">
                        <i className="fa-solid fa-calendar-days" aria-hidden="true" />
                        <span>Validity : {reduxStoreDataDashboard.validityDate}</span>
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="lpf-hero-right">
                <div className="lpf-completeness">
                  <div className="lpf-comp-head">
                    <span>Profile Completeness</span>
                    <span className="lpf-comp-pct">
                      {profileCompleteness.pct}%
                    </span>
                  </div>
                  <div
                    className="lpf-comp-track"
                    role="progressbar"
                    aria-label="Profile Completeness"
                    aria-valuenow={profileCompleteness.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="lpf-comp-fill"
                      style={{ width: `${profileCompleteness.pct}%` }}
                    />
                  </div>
                  <div className="lpf-comp-pill">
                    <i className="fa-solid fa-check" aria-hidden="true" />
                    <span>
                      {profileCompleteness.pct === 100
                        ? "Profile complete!"
                        : profileCompleteness.kycMissing
                        ? "Almost complete! Complete your KYC."
                        : "Almost complete! Finish remaining fields."}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="lpf-edit-hero-btn"
                  onClick={() => openTheActiveTabs("Personal")}
                >
                  <i className="far fa-edit" aria-hidden="true" />
                  <span>Edit Profile</span>
                </button>
              </div>
            </section>

            {/* Horizontal Single-Row Tabs */}
            <div className="lpf-tabs-shell">
              <div
                className="lpf-tablist"
                role="tablist"
                aria-label="Lender profile sections"
              >
                {PROFILE_TABS.map((tab, idx) => {
                  const isSelected = activeTab === tab.key;
                  return (
                    <React.Fragment key={tab.key}>
                      <button
                        ref={(el) => {
                          tabRefs.current[tab.key] = el;
                        }}
                        type="button"
                        role="tab"
                        id={tab.tabId}
                        aria-selected={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        className={`lpf-tab-btn ${tab.key} ${
                          isSelected ? "active" : ""
                        }`}
                        onClick={() => openTheActiveTabs(tab.key)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      >
                        <i className={tab.icon} aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                      {idx < PROFILE_TABS.length - 1 && (
                        <span className="lpf-tab-divider" aria-hidden="true" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Tab Panels */}
            <div className="profile-tab-cont">
              {/* About Tab */}
              <div
                role="tabpanel"
                id="per_details_tab"
                aria-labelledby="lpf-tab-about"
                hidden={activeTab !== "About"}
              >
                <div className="lpf-about-grid">
                  {/* Personal Details Overview Card */}
                  <div className="lpf-card">
                    <div className="lpf-card-head">
                      <div className="lpf-card-head-left">
                        <span className="lpf-icon-badge" aria-hidden="true">
                          <i className="fa-solid fa-user" />
                        </span>
                        <div>
                          <h5 className="lpf-card-title">Personal Details</h5>
                          <p className="lpf-card-sub">
                            Your basic profile information
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="lpf-edit-pill-btn"
                        onClick={() => openTheActiveTabs("Personal")}
                      >
                        <i className="far fa-edit" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="lpf-info-list">
                      <div className="lpf-info-row">
                        <span className="lpf-info-label">Name</span>
                        <span className="lpf-info-value">
                          {reduxStoreData?.firstName || "—"}
                        </span>
                      </div>
                      <div className="lpf-info-row">
                        <span className="lpf-info-label">Date of Birth</span>
                        <span className="lpf-info-value">
                          <i
                            className="fa-regular fa-calendar"
                            aria-hidden="true"
                          />
                          <span>{reduxStoreData?.dob || "—"}</span>
                        </span>
                      </div>
                      <div className="lpf-info-row">
                        <span className="lpf-info-label">Email ID</span>
                        <span className="lpf-info-value">
                          <i
                            className="fa-regular fa-envelope"
                            aria-hidden="true"
                          />
                          <span>{reduxStoreData?.email || "—"}</span>
                        </span>
                      </div>
                      <div className="lpf-info-row">
                        <span className="lpf-info-label">Mobile</span>
                        <span className="lpf-info-value">
                          <i className="fa-solid fa-phone" aria-hidden="true" />
                          <span>{reduxStoreData?.mobileNumber || "—"}</span>
                        </span>
                      </div>
                      <div className="lpf-info-row">
                        <span className="lpf-info-label">Address</span>
                        <span className="lpf-info-value">
                          <i
                            className="fa-solid fa-location-dot"
                            aria-hidden="true"
                          />
                          <span>
                            {reduxStoreData?.address}
                            {reduxStoreData?.address && reduxStoreData?.city
                              ? ", "
                              : ""}
                            {reduxStoreData?.city}
                            {!reduxStoreData?.address && !reduxStoreData?.city
                              ? "—"
                              : ""}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Quick Status Cards */}
                  <div className="lpf-status-stack">
                    <div className="lpf-status-card">
                      <div className="lpf-status-left">
                        <span className="lpf-icon-badge" aria-hidden="true">
                          <i className="fa-solid fa-building-columns" />
                        </span>
                        <div>
                          <h6 className="lpf-status-title">Bank Account</h6>
                          <p className="lpf-status-sub">
                            Your bank account details
                          </p>
                          <span
                            className={`lpf-status-badge ${
                              hasBankDetails ? "is-ok" : "is-pending"
                            }`}
                          >
                            <i
                              className={`fa-solid ${
                                hasBankDetails
                                  ? "fa-circle-check"
                                  : "fa-clock"
                              }`}
                              aria-hidden="true"
                            />
                            <span>
                              {hasBankDetails
                                ? "Account verified"
                                : "Verification Pending"}
                            </span>
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="lpf-edit-pill-btn"
                        onClick={() => openTheActiveTabs("Bank")}
                      >
                        <i className="far fa-edit" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="lpf-status-card">
                      <div className="lpf-status-left">
                        <span
                          className="lpf-icon-badge is-violet"
                          aria-hidden="true"
                        >
                          <i className="fa-regular fa-file-lines" />
                        </span>
                        <div>
                          <h6 className="lpf-status-title">KYC</h6>
                          <p className="lpf-status-sub">
                            Verify your identity (KYC)
                          </p>
                          <span
                            className={`lpf-status-badge ${
                              hasKycVerified ? "is-ok" : "is-pending"
                            }`}
                          >
                            <i
                              className={`fa-solid ${
                                hasKycVerified
                                  ? "fa-circle-check"
                                  : "fa-clock"
                              }`}
                              aria-hidden="true"
                            />
                            <span>
                              {hasKycVerified
                                ? "Documents Uploaded"
                                : "Verification Pending"}
                            </span>
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="lpf-edit-pill-btn"
                        onClick={() => openTheActiveTabs("Kyc")}
                      >
                        <i className="far fa-edit" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="lpf-status-card">
                      <div className="lpf-status-left">
                        <span
                          className="lpf-icon-badge is-emerald"
                          aria-hidden="true"
                        >
                          <i className="fa-solid fa-users" />
                        </span>
                        <div>
                          <h6 className="lpf-status-title">Nominee</h6>
                          <p className="lpf-status-sub">Your nominee details</p>
                          <span
                            className={`lpf-status-badge ${
                              hasNominee ? "is-ok" : "is-pending"
                            }`}
                          >
                            <i
                              className={`fa-solid ${
                                hasNominee ? "fa-circle-check" : "fa-clock"
                              }`}
                              aria-hidden="true"
                            />
                            <span>
                              {hasNominee ? "Nominee added" : "Nominee Pending"}
                            </span>
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="lpf-edit-pill-btn"
                        onClick={() => openTheActiveTabs("Nominee")}
                      >
                        <i className="far fa-edit" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bank Account Details Tab */}
              <div
                role="tabpanel"
                id="bankAccount_tab"
                aria-labelledby="lpf-tab-bank"
                hidden={activeTab !== "Bank"}
              >
                <div className="lpf-card">
                  <div className="lpf-card-head">
                    <div className="lpf-card-head-left">
                      <span className="lpf-icon-badge" aria-hidden="true">
                        <i className="fa-solid fa-building-columns" />
                      </span>
                      <div>
                        <h5 className="lpf-card-title">Bank Account Details</h5>
                        <p className="lpf-card-sub">
                          Verify IFSC and update your registered bank account
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lpf-note-banner">
                    <i className="fa-solid fa-circle-info" aria-hidden="true" />
                    <div>
                      <strong>Note:</strong> Please verify your Account Number
                      and IFSC first. Your remaining bank details will be filled
                      automatically after verification.
                    </div>
                  </div>

                  <div className="lpf-bank-steps" aria-label="Bank verification steps">
                    <span
                      className={`lpf-bank-step ${
                        bankaccountprofile.accountStatusCode === "ACCOUNT_IS_VALID" ||
                        (bankaccountprofile.nameAtBank && bankaccountprofile.bankName)
                          ? "is-done"
                          : "is-active"
                      }`}
                    >
                      <span className="lpf-bank-step-num">
                        {bankaccountprofile.accountStatusCode === "ACCOUNT_IS_VALID" ||
                        (bankaccountprofile.nameAtBank && bankaccountprofile.bankName) ? (
                          <i className="fa-solid fa-check" aria-hidden="true" />
                        ) : (
                          "1"
                        )}
                      </span>
                      <span>Verify Account &amp; IFSC</span>
                    </span>

                    <span
                      className={`lpf-bank-step ${
                        dashboarddata.isValid
                          ? "is-done"
                          : bankaccountprofile.nameAtBank && bankaccountprofile.bankName
                          ? "is-active"
                          : ""
                      }`}
                    >
                      <span className="lpf-bank-step-num">
                        {dashboarddata.isValid ? (
                          <i className="fa-solid fa-check" aria-hidden="true" />
                        ) : (
                          "2"
                        )}
                      </span>
                      <span>Send Mobile OTP</span>
                    </span>

                    <span
                      className={`lpf-bank-step ${
                        dashboarddata.submitbankdeatail ? "is-active" : ""
                      }`}
                    >
                      <span className="lpf-bank-step-num">3</span>
                      <span>Enter OTP &amp; Save</span>
                    </span>
                  </div>

                  <div className="lpf-form-grid">
                    <div className="lpf-field">
                      <label htmlFor="lpf-accountNumber">
                        Account Number <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-accountNumber"
                        type="tel"
                        className="form-control"
                        name="accountNumber"
                        onChange={handlebankchange}
                        onKeyPress={handleKeyPressNumber}
                        placeholder="Enter your Account Number"
                        maxLength={20}
                        value={bankaccountprofile.accountNumber}
                      />
                      {bankaccountprofile.accountNumbererror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.accountNumbererror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-confirmAccountNumber">
                        Confirm Account Number{" "}
                        <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-confirmAccountNumber"
                        type="tel"
                        className="form-control"
                        name="confirmAccountNumber"
                        onChange={handlebankchange}
                        onKeyPress={handleKeyPressNumber}
                        placeholder="Enter Confirm Account Number"
                        onPaste={handlePaste}
                        maxLength={20}
                        onCopy={handleCopy}
                        value={bankaccountprofile.confirmAccountNumber}
                      />
                      {bankaccountprofile.bankAccountError && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.bankAccountError}
                        </div>
                      )}
                      {nomineeDetails.copyerror && (
                        <div className="lpf-field-error">
                          {nomineeDetails.copyerror}
                        </div>
                      )}
                      {bankaccountprofile.confirmAccountNumbererror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.confirmAccountNumbererror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-ifscCode">
                        IFSC Code <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-ifscCode"
                        type="text"
                        className="form-control"
                        name="ifscCode"
                        onChange={handlebankchange}
                        onKeyPress={handleKeyPressNumberCapital}
                        placeholder="Enter your IFSC Code"
                        maxLength={11}
                        value={bankaccountprofile.ifscCode}
                      />
                      {bankaccountprofile.ifscCodeerror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.ifscCodeerror}
                        </div>
                      )}
                    </div>
                  </div>

                  {dashboarddata.verifyotp && (
                    <div className="lpf-form-actions" style={{ marginBottom: 16 }}>
                      <button
                        className="lpf-btn-warning"
                        type="button"
                        disabled={verifyingIfsc}
                        aria-busy={verifyingIfsc}
                        onClick={verifyBankAccountAndIfscapi}
                      >
                        {verifyingIfsc ? (
                          <>
                            <span className="lpf-spinner" aria-hidden="true" />
                            <span>Verifying IFSC...</span>
                          </>
                        ) : (
                          <>
                            <i className="fa-solid fa-circle-check" aria-hidden="true" />
                            <span>Verify IFSC</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="lpf-form-grid">
                    <div className="lpf-field">
                      <label htmlFor="lpf-nameAtBank">
                        Name as Per Bank <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-nameAtBank"
                        type="text"
                        className="form-control"
                        placeholder="Enter your Name"
                        name="nameAtBank"
                        onKeyPress={handleKeyPress}
                        onChange={handlebankchange}
                        value={bankaccountprofile.nameAtBank}
                        readOnly
                      />
                      {bankaccountprofile.nameAtBankerror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.nameAtBankerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-bankName">
                        Bank Name <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-bankName"
                        type="text"
                        className="form-control"
                        name="bankName"
                        onChange={handlebankchange}
                        onKeyPress={handleKeyPress}
                        placeholder="Enter your Bank Name"
                        value={bankaccountprofile.bankName}
                        readOnly
                      />
                      {bankaccountprofile.bankNameerror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.bankNameerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-branchName">
                        Branch <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-branchName"
                        type="text"
                        className="form-control"
                        name="branchName"
                        placeholder="Enter your Branch"
                        onKeyPress={handleKeyPress}
                        onChange={handlebankchange}
                        value={bankaccountprofile.branchName}
                        readOnly
                      />
                      {bankaccountprofile.branchNameerror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.branchNameerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-bankCity">
                        Bank City <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-bankCity"
                        type="text"
                        className="form-control"
                        name="bankCity"
                        placeholder="Enter your Bank City"
                        onChange={handlebankchange}
                        onKeyPress={handleKeyPress}
                        value={bankaccountprofile.bankCity}
                        readOnly
                      />
                      {bankaccountprofile.bankCityerror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.bankCityerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-bankMobile">
                        Mobile Number <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-bankMobile"
                        type="tel"
                        className="form-control"
                        name="moblieNumber"
                        onKeyPress={handleKeyPressNumber}
                        placeholder="Enter your Mobile Number"
                        onChange={handlebankchange}
                        maxLength={10}
                        value={bankaccountprofile.moblieNumber}
                      />
                      {bankaccountprofile.moblieNumbererror && (
                        <div className="lpf-field-error">
                          {bankaccountprofile.moblieNumbererror}
                        </div>
                      )}
                    </div>

                    {dashboarddata.isValid && (
                      <div className="lpf-field">
                        <label htmlFor="lpf-mobileOtp">
                          Otp <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-mobileOtp"
                          type="tel"
                          className="form-control"
                          name="mobileOtp"
                          placeholder="Enter your Mobile otp"
                          onChange={handlebankchange}
                          value={bankaccountprofile.mobileOtp}
                          maxLength={6}
                        />
                        {bankaccountprofile.mobileOtperror && (
                          <div className="lpf-field-error">
                            {bankaccountprofile.mobileOtperror}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="lpf-form-actions">
                    {dashboarddata.sendotpbtn && (
                      <button
                        className="lpf-btn-primary"
                        type="button"
                        disabled={sendingBankOtp}
                        aria-busy={sendingBankOtp}
                        onClick={sendotp}
                      >
                        {sendingBankOtp ? (
                          <>
                            <span className="lpf-spinner" aria-hidden="true" />
                            <span>Sending OTP...</span>
                          </>
                        ) : (
                          <>
                            <i className="fa-regular fa-paper-plane" aria-hidden="true" />
                            <span>{dashboarddata.sendotpbtnText}</span>
                          </>
                        )}
                      </button>
                    )}

                    {dashboarddata.submitbankdeatail && (
                      <button
                        className="lpf-btn-success"
                        type="button"
                        disabled={savingBankDetails}
                        aria-busy={savingBankDetails}
                        onClick={savebankdetailsProfile}
                      >
                        {savingBankDetails ? (
                          <>
                            <span className="lpf-spinner" aria-hidden="true" />
                            <span>Saving...</span>
                          </>
                        ) : (
                          <span>Save Details</span>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Nominee Details Tab */}
              <div
                role="tabpanel"
                id="nominee_tab"
                aria-labelledby="lpf-tab-nominee"
                hidden={activeTab !== "Nominee"}
              >
                <div className="lpf-card">
                  <div className="lpf-card-head">
                    <div className="lpf-card-head-left">
                      <span
                        className="lpf-icon-badge is-emerald"
                        aria-hidden="true"
                      >
                        <i className="fa-solid fa-user-plus" />
                      </span>
                      <div>
                        <h5 className="lpf-card-title">Nominee Details</h5>
                        <p className="lpf-card-sub">
                          Add or update your registered nominee information
                        </p>
                      </div>
                    </div>
                  </div>

                  <form action="#" onSubmit={(e) => handleNomineeclick(e)}>
                    <div className="lpf-form-grid">
                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeName">
                          Nominee Name <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeName"
                          type="text"
                          className="form-control"
                          placeholder="Enter your Nominee Name"
                          onKeyPress={handleKeyPress}
                          value={nomineeDetails.nomineeName}
                          name="nomineeName"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.nomineeNameerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.nomineeNameerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeRelation">
                          Relation <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeRelation"
                          type="text"
                          className="form-control"
                          placeholder="Enter your Relation"
                          onKeyPress={handleKeyPress}
                          value={nomineeDetails.relation}
                          name="relation"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.relationerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.relationerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeEmail">
                          Nominee Email <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeEmail"
                          type="email"
                          className="form-control"
                          placeholder="Enter Nominee Email"
                          value={nomineeDetails.nomineeEmail}
                          name="nomineeEmail"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.nomineeEmaileeror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.nomineeEmaileeror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeMobile">
                          Nominee Mobile Number{" "}
                          <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeMobile"
                          type="tel"
                          maxLength={10}
                          className="form-control"
                          placeholder="Enter Nominee mobile no"
                          onKeyPress={handleKeyPressNumber}
                          value={nomineeDetails.nomineeMobile}
                          name="nomineeMobile"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.nomineeMobileerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.nomineeMobileerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeAccountNo">
                          Nominee Account No{" "}
                          <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeAccountNo"
                          type="tel"
                          className="form-control"
                          placeholder="Enter Nominee Account No"
                          value={nomineeDetails.accountNo}
                          onKeyPress={handleKeyPressNumber}
                          name="accountNo"
                          maxLength={18}
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.accountNoerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.accountNoerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeIfsc">
                          Nominee IFSC Code{" "}
                          <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeIfsc"
                          type="tel"
                          className="form-control"
                          placeholder="Enter Nominee IFSC Code"
                          onKeyPress={handleKeyPressNumberCapital}
                          value={nomineeDetails.nomineeIfsc}
                          name="nomineeIfsc"
                          maxLength={11}
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.nomineeIfscerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.nomineeIfscerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeBank">
                          Nominee Bank Name{" "}
                          <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeBank"
                          type="text"
                          className="form-control"
                          placeholder="Enter Nominee Bank Name"
                          onKeyPress={handleKeyPress}
                          value={nomineeDetails.bank}
                          name="bank"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.bankerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.bankerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeCity">
                          Nominee City <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeCity"
                          type="text"
                          className="form-control"
                          placeholder="Enter Nominee City Name"
                          onKeyPress={handleKeyPress}
                          value={nomineeDetails.nomineecity}
                          name="nomineecity"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.nomineecityerror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.nomineecityerror}
                          </div>
                        )}
                      </div>

                      <div className="lpf-field">
                        <label htmlFor="lpf-nomineeBranch">
                          Branch <span className="login-danger">*</span>
                        </label>
                        <input
                          id="lpf-nomineeBranch"
                          type="text"
                          className="form-control"
                          placeholder="Enter Nominee Branch"
                          onKeyPress={handleKeyPress}
                          value={nomineeDetails.branch}
                          name="branch"
                          onChange={handlerNominee}
                        />
                        {nomineeDetails.brancherror && (
                          <div className="lpf-field-error">
                            {nomineeDetails.brancherror}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="lpf-form-actions">
                      <button
                        className="lpf-btn-success"
                        type="submit"
                        onClick={(e) => handleNomineeclick(e)}
                      >
                        Save
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Profile Details Edit Tab */}
              <div
                role="tabpanel"
                id="profile_tab"
                aria-labelledby="lpf-tab-personal"
                hidden={activeTab !== "Personal"}
              >
                <div className="lpf-card">
                  <div className="lpf-card-head">
                    <div className="lpf-card-head-left">
                      <span className="lpf-icon-badge" aria-hidden="true">
                        <i className="fa-regular fa-user" />
                      </span>
                      <div>
                        <h5 className="lpf-card-title">Personal Details</h5>
                        <p className="lpf-card-sub">
                          Update your identity, contact, and address details
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lpf-form-grid">
                    <div className="lpf-field">
                      <label htmlFor="lpf-firstName">
                        First Name <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-firstName"
                        type="text"
                        className="form-control"
                        placeholder="Enter First Name"
                        onKeyPress={handleKeyPress}
                        onChange={handlechange}
                        value={userProfile.firstName}
                        name="firstName"
                      />
                      {userProfile.firstNamrror && (
                        <div className="lpf-field-error">
                          {userProfile.firstNamrror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-lastName">Last Name</label>
                      <input
                        id="lpf-lastName"
                        type="text"
                        className="form-control"
                        placeholder="Enter Last Name"
                        onKeyPress={handleKeyPress}
                        onChange={handlechange}
                        value={userProfile.lastName}
                        name="lastName"
                      />
                      {userProfile.lastNamerror && (
                        <div className="lpf-field-error">
                          {userProfile.lastNamerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-panNumber">
                        Pan Number <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-panNumber"
                        type="tel"
                        className="form-control"
                        placeholder="Enter PAN Number"
                        onChange={handlechange}
                        onKeyPress={handleKeyPressNumberCapital}
                        value={userProfile.panNumber}
                        maxLength={10}
                        name="panNumber"
                        readOnly={userProfile.panNumber === "" ? false : true}
                      />
                      {userProfile.panNumbererror && (
                        <div className="lpf-field-error">
                          {userProfile.panNumbererror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-aadharNumber">Aadhaar Number</label>
                      <input
                        id="lpf-aadharNumber"
                        type="tel"
                        className="form-control"
                        placeholder="Enter Aadhaar Number"
                        onChange={handlechange}
                        value={userProfile.aadharNumber}
                        onKeyPress={handleKeyPressNumber}
                        maxLength={12}
                        name="aadharNumber"
                      />
                      {userProfile.aadhaarNumbererror && (
                        <div className="lpf-field-error">
                          {userProfile.aadhaarNumbererror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-dob">
                        Date of Birth <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-dob"
                        type={userProfile.dob === "" ? "date" : "text"}
                        className="form-control"
                        onChange={handlechange}
                        value={userProfile.dob}
                        maxLength={10}
                        name="dob"
                        max={new Date().toISOString().split("T")[0]}
                        readOnly={userProfile.dob === null ? false : true}
                      />
                      {userProfile.doberror && (
                        <div className="lpf-field-error">
                          {userProfile.doberror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-fatherName">
                        Father Name <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-fatherName"
                        type="text"
                        className="form-control"
                        onKeyPress={handleKeyPress}
                        placeholder="Enter Father Name"
                        onChange={handlechange}
                        value={userProfile.fatherName}
                        name="fatherName"
                      />
                      {userProfile.fatherNameerror && (
                        <div className="lpf-field-error">
                          {userProfile.fatherNameerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-mobileNumber">
                        Mobile No <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-mobileNumber"
                        type="tel"
                        maxLength={10}
                        className="form-control"
                        placeholder="Enter Mobile Name"
                        value={userProfile.mobileNumber}
                        name="mobileNumber"
                        readOnly
                      />
                      {userProfile.mobileNumbererror && (
                        <div className="lpf-field-error">
                          {userProfile.mobileNumbererror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-whatsAppNumber">
                        WhatsApp No <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-whatsAppNumber"
                        type="tel"
                        maxLength={12}
                        className="form-control"
                        placeholder="Enter WhatsApp"
                        onChange={handlechange}
                        onKeyPress={handleKeyPressNumber}
                        value={userProfile.whatsAppNumber}
                        name="whatsAppNumber"
                      />
                      {userProfile.whatsAppNumbererror && (
                        <div className="lpf-field-error">
                          {userProfile.whatsAppNumbererror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-email">
                        Email ID <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-email"
                        type="email"
                        className="form-control"
                        placeholder="Enter Email Id"
                        value={userProfile.email}
                        name="email"
                        readOnly
                      />
                      {userProfile.emailerror && (
                        <div className="lpf-field-error">
                          {userProfile.emailerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-permanentAddress">
                        Residence Address{" "}
                        <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-permanentAddress"
                        type="text"
                        className="form-control"
                        placeholder="Enter Residence Address"
                        onChange={handlechange}
                        value={userProfile.permanentAddress}
                        name="permanentAddress"
                      />
                      {userProfile.permanentAddresserror && (
                        <div className="lpf-field-error">
                          {userProfile.permanentAddresserror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-pinCode">
                        Pin Code <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-pinCode"
                        type="number"
                        className="form-control"
                        placeholder="Enter Pincode"
                        maxLength={6}
                        onChange={handlechange}
                        value={userProfile.pinCode}
                        name="pinCode"
                      />
                      {userProfile.pinCodeerror && (
                        <div className="lpf-field-error">
                          {userProfile.pinCodeerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-address">
                        Locality <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-address"
                        type="text"
                        className="form-control"
                        placeholder="Enter Locality"
                        onChange={handlechange}
                        value={userProfile.address}
                        name="address"
                      />
                      {userProfile.addresserror && (
                        <div className="lpf-field-error">
                          {userProfile.addresserror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-city">
                        City <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-city"
                        type="text"
                        className="form-control"
                        placeholder="Enter City"
                        onKeyPress={handleKeyPress}
                        onChange={handlechange}
                        value={userProfile.city}
                        name="city"
                      />
                      {userProfile.cityer && (
                        <div className="lpf-field-error">
                          {userProfile.cityer}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-state">
                        State <span className="login-danger">*</span>
                      </label>
                      <input
                        id="lpf-state"
                        type="text"
                        className="form-control"
                        placeholder="Enter State"
                        onChange={handlechange}
                        onKeyPress={handleKeyPress}
                        value={userProfile.state}
                        name="state"
                      />
                      {userProfile.stateerror && (
                        <div className="lpf-field-error">
                          {userProfile.stateerror}
                        </div>
                      )}
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-facebookUrl">Facebook URL</label>
                      <input
                        id="lpf-facebookUrl"
                        type="text"
                        className="form-control"
                        placeholder="Enter Facebook Url"
                        onChange={handlechange}
                        value={userProfile.facebookUrl}
                        name="facebookUrl"
                      />
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-twitterUrl">Twitter URL</label>
                      <input
                        id="lpf-twitterUrl"
                        type="text"
                        className="form-control"
                        placeholder="Enter Twitter Url"
                        onChange={handlechange}
                        value={userProfile.twitterUrl}
                        name="twitterUrl"
                      />
                    </div>

                    <div className="lpf-field">
                      <label htmlFor="lpf-linkedinUrl">Linkedin URL</label>
                      <input
                        id="lpf-linkedinUrl"
                        type="text"
                        className="form-control"
                        placeholder="Enter Linkedin Url"
                        onChange={handlechange}
                        value={userProfile.linkedinUrl}
                        name="linkedinUrl"
                      />
                    </div>
                  </div>

                  <div className="lpf-form-actions">
                    <button
                      className="lpf-btn-primary"
                      type="button"
                      onClick={handleprofileUpdate}
                    >
                      Save Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Upload KYC Tab */}
              <div
                role="tabpanel"
                id="uploadKyc_tab"
                aria-labelledby="lpf-tab-kyc"
                hidden={activeTab !== "Kyc"}
              >
                <div className="lpf-card">
                  <div className="lpf-card-head">
                    <div className="lpf-card-head-left">
                      <span
                        className="lpf-icon-badge is-violet"
                        aria-hidden="true"
                      >
                        <i className="fa-solid fa-upload" />
                      </span>
                      <div>
                        <h5 className="lpf-card-title">Upload KYC</h5>
                        <p className="lpf-card-sub">
                          Upload clear images or PDFs for identity verification
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lpf-kyc-grid">
                    <div
                      className={`lpf-kyc-tile ${
                        kyc.PanCard !== undefined &&
                        kyc.PanCard !== "" &&
                        kyc.PanCard.fileName
                          ? "is-uploaded"
                          : ""
                      }`}
                    >
                      <div className="lpf-kyc-tile-head">
                        <p className="lpf-kyc-label">
                          Pan Card <span className="star-red">*</span>
                        </p>
                      </div>
                      <input
                        type="file"
                        name="pan"
                        accept="image/*,application/pdf"
                        id="pan"
                        className="hide-input"
                        onChange={handlefileupload}
                      />
                      <label htmlFor="pan" className="lpf-kyc-upload-btn">
                        <FeatherIcon icon="upload" size={14} />
                        <span>Choose File</span>
                      </label>
                      {kyc.PanCard !== undefined &&
                      kyc.PanCard !== "" &&
                      kyc.PanCard.fileName ? (
                        <p className="lpf-kyc-status is-done">
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          <span>{kyc.PanCard.fileName}</span>
                        </p>
                      ) : (
                        <p className="lpf-kyc-status is-pending">
                          <i className="fa-solid fa-upload" aria-hidden="true" />
                          <span>Upload Pan</span>
                        </p>
                      )}
                    </div>

                    <div
                      className={`lpf-kyc-tile ${
                        kyc.CHEQUELEAF !== undefined &&
                        kyc.CHEQUELEAF !== "" &&
                        kyc.CHEQUELEAF.fileName
                          ? "is-uploaded"
                          : ""
                      }`}
                    >
                      <div className="lpf-kyc-tile-head">
                        <p className="lpf-kyc-label">
                          Cheque Leaf <span className="star-red">*</span>
                        </p>
                      </div>
                      <input
                        type="file"
                        name="CHEQUELEAF"
                        accept="image/*,application/pdf"
                        id="CHEQUELEAF"
                        className="hide-input"
                        onChange={handlefileupload}
                      />
                      <label
                        htmlFor="CHEQUELEAF"
                        className="lpf-kyc-upload-btn"
                      >
                        <FeatherIcon icon="upload" size={14} />
                        <span>Choose File</span>
                      </label>
                      {kyc.CHEQUELEAF !== undefined &&
                      kyc.CHEQUELEAF !== "" &&
                      kyc.CHEQUELEAF.fileName ? (
                        <p className="lpf-kyc-status is-done">
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          <span>{kyc.CHEQUELEAF.fileName}</span>
                        </p>
                      ) : (
                        <p className="lpf-kyc-status is-pending">
                          <i className="fa-solid fa-upload" aria-hidden="true" />
                          <span>Upload Cheque Leaf</span>
                        </p>
                      )}
                    </div>

                    <div
                      className={`lpf-kyc-tile ${
                        kyc.aadhar !== undefined &&
                        kyc.aadhar !== "" &&
                        kyc.aadhar.fileName
                          ? "is-uploaded"
                          : ""
                      }`}
                    >
                      <div className="lpf-kyc-tile-head">
                        <p className="lpf-kyc-label">
                          Aadhaar <span className="star-red">*</span>
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        name="aadhar"
                        id="aadhar"
                        className="hide-input"
                        onChange={handlefileupload}
                      />
                      <label htmlFor="aadhar" className="lpf-kyc-upload-btn">
                        <FeatherIcon icon="upload" size={14} />
                        <span>Choose File</span>
                      </label>
                      {kyc.aadhar !== undefined &&
                      kyc.aadhar !== "" &&
                      kyc.aadhar.fileName ? (
                        <p className="lpf-kyc-status is-done">
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          <span>{kyc.aadhar.fileName}</span>
                        </p>
                      ) : (
                        <p className="lpf-kyc-status is-pending">
                          <i className="fa-solid fa-upload" aria-hidden="true" />
                          <span>Upload Aadhaar</span>
                        </p>
                      )}
                    </div>

                    <div
                      className={`lpf-kyc-tile ${
                        kyc.DRIVINGLICENCE !== undefined &&
                        kyc.DRIVINGLICENCE !== "" &&
                        kyc.DRIVINGLICENCE.fileName
                          ? "is-uploaded"
                          : ""
                      }`}
                    >
                      <div className="lpf-kyc-tile-head">
                        <p className="lpf-kyc-label">Driving License</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        name="DRIVINGLICENCE"
                        id="license"
                        className="hide-input"
                        onChange={handlefileupload}
                      />
                      <label htmlFor="license" className="lpf-kyc-upload-btn">
                        <FeatherIcon icon="upload" size={14} />
                        <span>Choose File</span>
                      </label>
                      {kyc.DRIVINGLICENCE !== undefined &&
                      kyc.DRIVINGLICENCE !== "" &&
                      kyc.DRIVINGLICENCE.fileName ? (
                        <p className="lpf-kyc-status is-done">
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          <span>{kyc.DRIVINGLICENCE.fileName}</span>
                        </p>
                      ) : (
                        <p className="lpf-kyc-status is-pending">
                          <i className="fa-solid fa-upload" aria-hidden="true" />
                          <span>Upload Driving License</span>
                        </p>
                      )}
                    </div>

                    <div
                      className={`lpf-kyc-tile ${
                        kyc.VOTERID !== undefined &&
                        kyc.VOTERID !== "" &&
                        kyc.VOTERID.fileName
                          ? "is-uploaded"
                          : ""
                      }`}
                    >
                      <div className="lpf-kyc-tile-head">
                        <p className="lpf-kyc-label">Voter ID</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        id="VOTERID"
                        name="VOTERID"
                        onChange={handlefileupload}
                        className="hide-input"
                      />
                      <label htmlFor="VOTERID" className="lpf-kyc-upload-btn">
                        <FeatherIcon icon="upload" size={14} />
                        <span>Choose File</span>
                      </label>
                      {kyc.VOTERID !== undefined &&
                      kyc.VOTERID !== "" &&
                      kyc.VOTERID.fileName ? (
                        <p className="lpf-kyc-status is-done">
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          <span>{kyc.VOTERID.fileName}</span>
                        </p>
                      ) : (
                        <p className="lpf-kyc-status is-pending">
                          <i className="fa-solid fa-upload" aria-hidden="true" />
                          <span>Upload Voter Id</span>
                        </p>
                      )}
                    </div>

                    <div
                      className={`lpf-kyc-tile ${
                        kyc.Passport !== undefined &&
                        kyc.Passport !== "" &&
                        kyc.Passport.fileName
                          ? "is-uploaded"
                          : ""
                      }`}
                    >
                      <div className="lpf-kyc-tile-head">
                        <p className="lpf-kyc-label">Passport</p>
                      </div>
                      <input
                        type="file"
                        id="Passport"
                        accept="image/*,application/pdf"
                        name="Passport"
                        onChange={handlefileupload}
                        className="hide-input"
                      />
                      <label htmlFor="Passport" className="lpf-kyc-upload-btn">
                        <FeatherIcon icon="upload" size={14} />
                        <span>Choose File</span>
                      </label>
                      {kyc.Passport !== undefined &&
                      kyc.Passport !== "" &&
                      kyc.Passport.fileName ? (
                        <p className="lpf-kyc-status is-done">
                          <i className="fa-solid fa-check" aria-hidden="true" />
                          <span>{kyc.Passport.fileName}</span>
                        </p>
                      ) : (
                        <p className="lpf-kyc-status is-pending">
                          <i className="fa-solid fa-upload" aria-hidden="true" />
                          <span>Upload Passport</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Update WhatsApp Number Tab */}
              <div
                role="tabpanel"
                id="whatapp1"
                aria-labelledby="lpf-tab-whatsapp"
                hidden={activeTab !== "whatapp1"}
              >
                <div className="lpf-card">
                  <div className="lpf-card-head">
                    <div className="lpf-card-head-left">
                      <span
                        className="lpf-icon-badge is-emerald"
                        aria-hidden="true"
                      >
                        <i className="fa fa-whatsapp" />
                      </span>
                      <div>
                        <h5 className="lpf-card-title">
                          Update Your WhatsApp Number
                        </h5>
                        <p className="lpf-card-sub">
                          Verify your new WhatsApp number via OTP
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lpf-whatsapp-box">
                    {whatappnumber.submit ? (
                      <>
                        <PhoneInput
                          className="phoneinputfiled"
                          value={value}
                          onChange={setValue}
                          defaultCountry="IN"
                          maxLength={11}
                        />
                        {whatappnumber.whatapperror && (
                          <div className="lpf-field-error">
                            {whatappnumber.whatapperror}
                          </div>
                        )}
                        <button
                          className="lpf-btn-primary"
                          type="button"
                          onClick={() => sendWhatsappOtpapi1()}
                          disabled={valid}
                        >
                          SEND OTP
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="lpf-field">
                          <label htmlFor="lpf-whatsappOtp">
                            Enter 4 Digit OTP
                          </label>
                          <input
                            id="lpf-whatsappOtp"
                            className="form-control"
                            type="tel"
                            name="otp"
                            maxLength={4}
                            placeholder="Enter 4 Digit OTP"
                            onKeyPress={handleKeyPressNumber}
                            onChange={handlechangewhatapp}
                          />
                          {whatappnumber.otperror && (
                            <div className="lpf-field-error">
                              {whatappnumber.otperror}
                            </div>
                          )}
                        </div>

                        <div className="lpf-form-actions">
                          <button
                            className="lpf-btn-secondary"
                            type="button"
                            onClick={sendWhatsappOtpapi111}
                          >
                            RESEND OTP
                          </button>
                          <button
                            className="lpf-btn-primary"
                            type="button"
                            onClick={() => verifyWhatsappOtp()}
                          >
                            VERIFY OTP
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Main Wrapper */}
    </>
  );
};

export default Profile;
