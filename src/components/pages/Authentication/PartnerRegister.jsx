import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { login } from "../../imagepath";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { MARKETPLACE_URL } from "../../../config";
import { clearLastVisitedUrls } from "../../../utils/redirectUtils";
import FeatherIcon from "feather-icons-react/build/FeatherIcon";

const PartnerRegister = () => {
  let inputRef = useRef();
  let inputRef2 = useRef();

  const showIcon = () => (
    <i class="feather feather-eye" aria-hidden="true"><FeatherIcon icon="eye" /></i>
  );
  const hideIcon = () => (
    <i class="feather feather-eye-slash" aria-hidden="true"><FeatherIcon icon="eye-off" /></i>
  );

  // step: 1 = basic info, 2 = OTP verify, 3 = SPOC details
  const [step, setStep] = useState(1);

  const [data, setdata] = useState({
    partnername: "",
    partneremail: "",
    phonenumber: "",
    smobilenumber: "",
    sname: "",
    semail: "",
    partnernameerror: "",
    partneremailerror: "",
    phonenumbererror: "",
    smobilenumbererror: "",
    snameerror: "",
    semailerror: "",
  });

  const [otpValue, setOtpValue] = useState("");
  const [otpSession, setOtpSession] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const dispatch = useDispatch();
  const reduxStoreData = useSelector((d) => d.counter.userProfile);

  useEffect(() => { clearLastVisitedUrls(); }, []);

  // countdown for resend
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const handlechange = (event) => {
    const { name, value } = event.target;
    setdata((prev) => ({ ...prev, [name]: value, [name + "error"]: "" }));
  };

  // ── Step 1 → send OTP ────────────────────────────────────────────────────
  const handleStep1 = async () => {
    const errors = {};
    if (!data.partnername.trim()) errors.partnernameerror = "Please enter Partner Name";
    if (!data.partneremail.trim()) errors.partneremailerror = "Please enter Partner Email";
    if (!data.phonenumber.trim()) {
      errors.phonenumbererror = "Please enter Partner Mobile Number";
    } else if (!/^[6-9]\d{9}$/.test(data.phonenumber.trim())) {
      errors.phonenumbererror = "Enter a valid 10-digit Indian mobile number";
    }
    setdata((prev) => ({ ...prev, ...errors }));
    if (Object.keys(errors).length > 0) return;

    setOtpSending(true);
    setSubmitError("");
    try {
      const res = await axios.post(`${MARKETPLACE_URL}/v1/user/sendMobileOtp`, {
        mobileNumber: data.phonenumber.trim(),
      });
      setOtpSession(res.data?.mobileOtpSession || "");
      setStep(2);
      setResendCooldown(30);
    } catch (err) {
      const msg = err.response?.data?.errorMessage || err.response?.data?.message || "Failed to send OTP. Please try again.";
      setSubmitError(msg);
    } finally {
      setOtpSending(false);
    }
  };

  // ── Step 2 → verify OTP ──────────────────────────────────────────────────
  const handleVerifyOtp = async () => {
    if (!otpValue.trim()) { setOtpError("Please enter the OTP"); return; }
    setOtpVerifying(true);
    setOtpError("");
    try {
      await axios.post(`${MARKETPLACE_URL}/v1/user/verifyMobileOtpValue`, {
        mobileNumber: data.phonenumber.trim(),
        mobileOtpValue: otpValue.trim(),
        mobileOtpSession: otpSession,
      });
      setStep(3);
    } catch (err) {
      const msg = err.response?.data?.errorMessage || err.response?.data?.message || "Invalid OTP. Please try again.";
      setOtpError(msg);
    } finally {
      setOtpVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setOtpSending(true);
    setOtpError("");
    try {
      const res = await axios.post(`${MARKETPLACE_URL}/v1/user/sendMobileOtp`, {
        mobileNumber: data.phonenumber.trim(),
      });
      setOtpSession(res.data?.mobileOtpSession || "");
      setResendCooldown(30);
    } catch (err) {
      setOtpError("Failed to resend OTP. Please try again.");
    } finally {
      setOtpSending(false);
    }
  };

  // ── Step 3 → submit registration ─────────────────────────────────────────
  const handlesubmit1 = async () => {
    const errors = {};
    if (!data.smobilenumber.trim()) errors.smobilenumbererror = "Please enter SPOC Mobile Number";
    if (!data.semail.trim()) errors.semailerror = "Please enter SPOC Email";
    if (!data.sname.trim()) errors.snameerror = "Please enter SPOC Name";
    setdata((prev) => ({ ...prev, ...errors }));
    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    setSubmitError("");
    try {
      await axios.post(`${MARKETPLACE_URL}/v1/user/partnerRegistrationFlow`, {
        partnerName: data.partnername,
        partnerEmail: data.partneremail,
        partnermobileNumber: data.phonenumber,
        pocName: data.sname,
        listOfPoCEmail: data.semail,
        listOfPoCMobileNumber: data.smobilenumber,
      });
      setSubmitted(true);
    } catch (err) {
      const msg = err.response?.data?.errorMessage || err.response?.data?.message || "Registration failed. Please try again.";
      setSubmitError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-wrapper login-body">
      <div className="login-wrapper">
        <div className="container">
          <div className="loginbox">
            <div className="login-left">
              <img className="img-fluid" src={login} alt="Logo" />
            </div>
            <div className="login-right">
              <div className="login-right-wrap">
                <h1 style={{ marginBottom: "1rem" }}>Register as a Partner</h1>

                {/* Success */}
                {submitted && (
                  <div style={{ textAlign: "center", padding: "20px 0" }}>
                    <div style={{ fontSize: "48px", color: "#28a745" }}>✓</div>
                    <h3 style={{ color: "#28a745" }}>Registration Successful!</h3>
                    <p>Thank you! Your partner registration has been received. You will receive an email with your login credentials shortly.</p>
                    <Link to="/login" className="btn btn-primary">Go to Login</Link>
                  </div>
                )}

                {/* Error banner */}
                {!submitted && submitError && (
                  <div style={{ color: "red", marginBottom: "12px", padding: "10px", background: "#fff3f3", borderRadius: "4px", border: "1px solid #ffcccc" }}>
                    {submitError}
                  </div>
                )}

                {/* ── STEP 1: Basic Info ── */}
                {!submitted && step === 1 && (
                  <>
                    <div className="form-group">
                      <label>Partner Name <span className="login-danger">*</span></label>
                      <input className="form-control" type="text" name="partnername" onChange={handlechange} />
                      <span className="profile-views"><i className="fas fa-user-circle" /></span>
                      {data.partnernameerror && <div className="error">{data.partnernameerror}</div>}
                    </div>

                    <div className="form-group">
                      <label>Partner Email <span className="login-danger">*</span></label>
                      <input className="form-control" type="email" name="partneremail" onChange={handlechange} />
                      <span className="profile-views"><i className="fas fa-envelope" /></span>
                      {data.partneremailerror && <div className="error">{data.partneremailerror}</div>}
                    </div>

                    <div className="form-group">
                      <label>Partner Mobile Number <span className="login-danger">*</span></label>
                      <input ref={inputRef} className="form-control pass-input" name="phonenumber" type="tel" maxLength={10} onChange={handlechange} />
                      <span className="profile-views"><i className="fas fa-phone" /></span>
                      {data.phonenumbererror && <div className="error">{data.phonenumbererror}</div>}
                    </div>

                    <div className="dont-have">Already Registered? <Link to="/login">Login</Link></div>
                    <div className="form-group mb-0">
                      <button className="btn btn-primary btn-block" onClick={handleStep1} disabled={otpSending}>
                        {otpSending ? "Sending OTP..." : "Next — Verify Mobile"}
                      </button>
                    </div>
                  </>
                )}

                {/* ── STEP 2: OTP Verification ── */}
                {!submitted && step === 2 && (
                  <>
                    <div style={{ background: "#f0f9f0", border: "1px solid #c3e6cb", borderRadius: "6px", padding: "12px 16px", marginBottom: "20px", fontSize: "14px", color: "#155724" }}>
                      OTP sent to <strong>{data.phonenumber}</strong>. Enter it below to verify your mobile number.
                    </div>

                    <div className="form-group">
                      <label>Enter OTP <span className="login-danger">*</span></label>
                      <input
                        className="form-control"
                        type="number"
                        maxLength={6}
                        value={otpValue}
                        onChange={(e) => { setOtpValue(e.target.value); setOtpError(""); }}
                        placeholder="6-digit OTP"
                        style={{ letterSpacing: "4px", fontSize: "20px", textAlign: "center" }}
                      />
                      {otpError && <div className="error" style={{ color: "red", fontSize: "13px", marginTop: "4px" }}>{otpError}</div>}
                    </div>

                    <div style={{ textAlign: "right", marginBottom: "16px", fontSize: "13px" }}>
                      {resendCooldown > 0
                        ? <span style={{ color: "#888" }}>Resend OTP in {resendCooldown}s</span>
                        : <span style={{ color: "#007bff", cursor: "pointer" }} onClick={handleResendOtp}>
                            {otpSending ? "Sending..." : "Resend OTP"}
                          </span>
                      }
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <button className="btn btn-outline-secondary" style={{ flex: 1 }} onClick={() => { setStep(1); setOtpValue(""); setOtpError(""); }}>
                        Back
                      </button>
                      <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleVerifyOtp} disabled={otpVerifying}>
                        {otpVerifying ? "Verifying..." : "Verify OTP"}
                      </button>
                    </div>
                  </>
                )}

                {/* ── STEP 3: SPOC Details ── */}
                {!submitted && step === 3 && (
                  <>
                    <div style={{ background: "#f0f9f0", border: "1px solid #c3e6cb", borderRadius: "6px", padding: "10px 14px", marginBottom: "16px", fontSize: "13px", color: "#155724" }}>
                      ✓ Mobile {data.phonenumber} verified. Fill in SPOC details to complete registration.
                    </div>

                    <div className="form-group">
                      <label>SPOC Mobile Number <span className="login-danger">*</span></label>
                      <input ref={inputRef2} className="form-control pass-confirm" type="number" name="smobilenumber" onChange={handlechange} />
                      <span className="profile-views"><i className="fas fa-phone" /></span>
                      {data.smobilenumbererror && <div className="error">{data.smobilenumbererror}</div>}
                    </div>
                    <p style={{ fontSize: "12px" }}>SPOC (Single Point of Contact)</p>

                    <div className="form-group">
                      <label>SPOC Name <span className="login-danger">*</span></label>
                      <input ref={inputRef2} className="form-control pass-confirm" type="text" name="sname" onChange={handlechange} />
                      <span className="profile-views"><i className="fas fa-user-circle" /></span>
                      {data.snameerror && <div className="error">{data.snameerror}</div>}
                    </div>

                    <div className="form-group">
                      <label>SPOC Email <span className="login-danger">*</span></label>
                      <input ref={inputRef2} className="form-control pass-confirm" type="email" name="semail" onChange={handlechange} />
                      <span className="profile-views"><i className="fas fa-envelope" /></span>
                      {data.semailerror && <div className="error">{data.semailerror}</div>}
                    </div>

                    <div className="form-group mb-0">
                      <button className="btn btn-primary btn-block" onClick={handlesubmit1} disabled={loading}>
                        {loading ? "Submitting..." : "Submit"}
                      </button>
                    </div>
                  </>
                )}

                <div className="login-or"><span className="or-line" /><span className="span-or">or</span></div>
                <div className="social-login">
                  <Link to="#"><i className="fab fa-google-plus-g" /></Link>
                  <Link to="#"><i className="fab fa-facebook-f" /></Link>
                  <Link to="#"><i className="fab fa-twitter" /></Link>
                  <Link to="#"><i className="fab fa-linkedin-in" /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerRegister;
