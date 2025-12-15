import React, { useState, useEffect, useRef } from "react";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

// SVG Icons
const BackArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const SuccessCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

// 📱 Phone Input Step
const PhoneStep = ({
  onContinue,
  onClose,
  phoneNumber,
  setPhoneNumber,
  countryCode,
  setCountryCode,
}) => {
  const countryCodes = ["+91", "+1", "+44", "+61", "+49", "+33", "+34", "+39"];

  const isButtonDisabled = phoneNumber.length < 7;

  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setPhoneNumber(value);
  };

  return (
    <>
      {/* ❌ Close button ABOVE the Login/Signup line */}
      <div className="flex justify-end mb-3">
        <button
          onClick={onClose}
          className="text-gray-600 hover:text-gray-900"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Login Header */}
      <h2 className="text-2xl font-bold text-center font-[Poppins] text-gray-800">
        Login / Sign up
      </h2>

      <p className="text-center font-[Inter] text-gray-500 mt-2 mb-8">
        Enter your mobile number
      </p>

      {/* Mobile Input Section */}
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <select
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          className="w-full sm:w-auto border border-[#FF6B21] rounded-lg px-3 py-3 focus:ring-0 focus:border-[#FF6B21] font-medium"
        >
          {countryCodes.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>

        <input
          type="tel"
          value={phoneNumber}
          onChange={handleInputChange}
          placeholder="Mobile number"
          className="flex-1 w-full px-4 py-3 font-[Inter] border border-[#FF6B21] rounded-lg focus:border-[#FF6B21] focus:ring-0"
        />
      </div>

      {/* Continue Button */}
      <button
        onClick={onContinue}
        disabled={isButtonDisabled}
        className={`w-full mt-6 font-[Inter] py-3 rounded-lg text-white font-bold transition ${
          isButtonDisabled
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-[#FF6B21] hover:bg-[#FF6B21]"
        }`}
      >
        Continue
      </button>

      {/* Terms */}
      <p className="text-xs font-[Inter] text-gray-400 text-center mt-6">
        By continuing, you agree to our{" "}
        <a href="/term" className="text-[#FF6B21] font-medium">
          Terms of Service
        </a>{" "}
        &{" "}
        <a href="/privacy" className="text-[#FF6B21] font-medium">
          Privacy Policy
        </a>
      </p>
    </>
  );
};

// 🔢 OTP STEP
const OtpStep = ({ onVerify, phoneNumber, countryCode }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(25);
  const inputsRef = useRef([]);

  useEffect(() => {
    const interval = setInterval(
      () => setTimer((prev) => (prev > 0 ? prev - 1 : 0)),
      1000
    );
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) inputsRef.current[index + 1].focus();
    const fullOtp = newOtp.join("");
    if (fullOtp.length === 4) onVerify(fullOtp);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputsRef.current[index - 1].focus();
  };

  return (
    <>
      <h2 className="text-xl font-bold text-gray-800 font-[Poppins] mb-2 text-center">
        OTP Verification
      </h2>
      <p className="text-center font-[Inter] text-gray-500 mb-8">
        We have sent a verification code to <br />
        <span className="font-bold text-gray-800">
          {countryCode}-{phoneNumber}
        </span>
      </p>

      <div className="flex justify-center gap-3 md:gap-4 mb-8">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            type="tel"
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className="w-14 h-14 md:w-16 md:h-16 text-center text-2xl font-bold border border-[#FF6B21] rounded-lg focus:border-[#FF6B21] focus:ring-0"
          />
        ))}
      </div>

      <p className="text-center text-sm text-gray-500">
        {timer > 0
          ? `Resend Code in ${timer}s`
          : (
            <a href="#" className="text-[#FF6B21] font-medium">
              Resend Code
            </a>
            )}
      </p>
    </>
  );
};

// SUCCESS STEP
const SuccessStep = () => (
  <div className="flex flex-col items-center justify-center p-8">
    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
      <SuccessCheckIcon />
    </div>
    <p className="text-xl font-semibold font-[Inter] text-gray-800">
      Successfully logged in!
    </p>
  </div>
);

// MAIN MODAL
const LoginModal = ({
  isOpen = false,
  onClose = () => {},
  onLoginSuccess = () => {},
  renderInline = false,
}) => {
  const [step, setStep] = useState("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [sessionId, setSessionId] = useState(null);

  const handleContinue = () => {
    if (phoneNumber.length >= 7) {
      const headers = new Headers();
      headers.append("clientId", "13c8d9db3efb464bac9c811ae5960965");
      headers.append("clientSecret", "1fc374d23a4c47bba37189c15942ba84");
      headers.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        to: `${countryCode.replace("+", "")}${phoneNumber}`,
        expiry: 300,
        otplength: 4,
        authway: "SMS",
      });

      fetch("https://app.authyo.io/api/v1/auth/sendotp", {
        method: "POST",
        headers,
        body: raw,
      })
        .then((res) => res.json())
        .then((result) => {
          const sid = result.data?.results?.[0]?.maskId;
          if (sid) {
            setSessionId(sid);
            setStep("otp");
          } else {
            alert(result.message || "Failed to send OTP");
          }
        })
        .catch(() => alert("Error sending OTP"));
    }
  };

  const handleVerifyOtp = async (otp) => {
    if (!sessionId) return alert("Session Missing!");

    const headers = new Headers();
    headers.append("clientId", "13c8d9db3efb464bac9c811ae5960965");
    headers.append("clientSecret", "1fc374d23a4c47bba37189c15942ba84");

    const url = `https://app.authyo.io/api/v1/auth/verifyotp?maskId=${sessionId}&otp=${otp}`;

    try {
      const response = await fetch(url, { method: "GET", headers });
      const result = await response.json();

      if (result.success) {
        const userRef = doc(db, "users", `${countryCode}${phoneNumber}`);
        const docSnap = await getDoc(userRef);

        if (!docSnap.exists()) {
          await setDoc(userRef, {
            phone: `${countryCode}${phoneNumber}`,
            createdAt: new Date(),
          });
        }

        setStep("success");
        setTimeout(() => {
          onLoginSuccess({ phone: `${countryCode}${phoneNumber}` });
          if (!renderInline) onClose();
        }, 1000);
      } else {
        alert("Incorrect OTP");
      }
    } catch {
      alert("OTP verification failed");
    }
  };

  if (!isOpen && !renderInline) return null;

  return (
    <div
      className={`${
        renderInline
          ? "max-w-md mx-auto"
          : "fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[100]"
      }`}
      onClick={() => {
        if (!renderInline) onClose();
      }}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto p-6 md:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
       

        {step === "phone" && (
          <PhoneStep
            onContinue={handleContinue}
            onClose={onClose}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            countryCode={countryCode}
            setCountryCode={setCountryCode}
          />
        )}

        {step === "otp" && (
          <OtpStep
            onVerify={handleVerifyOtp}
            phoneNumber={phoneNumber}
            countryCode={countryCode}
          />
        )}

        {step === "success" && <SuccessStep />}
      </div>
    </div>
  );
};

export default LoginModal;
