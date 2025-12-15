import React, { useState, useEffect, useRef } from "react";

// --- SVG Icons ---
const BackArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const SuccessCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 text-white">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

// --- Phone Input Step ---
const PhoneStep = ({ onContinue, phoneNumber, setPhoneNumber }) => {
  const isButtonDisabled = phoneNumber.length !== 10;
  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) setPhoneNumber(value);
  };
  return (
    <>
      <div className="flex justify-center mb-6">
        <div className="bg-yellow-400 p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>
      <h2 className="text-2xl font-bold text-center text-gray-800">India's last minute app</h2>
      <p className="text-center text-gray-500 mt-2 mb-8">Log in or Sign up</p>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-800 font-medium">+91</div>
        <input
          type="tel"
          value={phoneNumber}
          onChange={handleInputChange}
          placeholder="Enter mobile number"
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B21] focus:border-[#FF6B21] transition"
        />
      </div>
      <button
        onClick={onContinue}
        disabled={isButtonDisabled}
        className={`w-full mt-6 py-3 rounded-lg text-white font-bold transition ${
          isButtonDisabled ? "bg-gray-300 cursor-not-allowed" : "bg-[#FF6B21] hover:bg-[#FF6B21]"
        }`}
      >
        Continue
      </button>
      <p className="text-xs text-gray-400 text-center mt-6">
        By continuing, you agree to our{" "}
        <a href="#" className="text-[#FF6B21] font-medium">
          Terms of Service
        </a>{" "}
        &{" "}
        <a href="#" className="text-[#FF6B21] font-medium">
          Privacy Policy
        </a>
      </p>
    </>
  );
};

// --- OTP Step ---
const OtpStep = ({ onVerify, phoneNumber }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(25);
  const inputsRef = useRef([]);

  useEffect(() => {
    const interval = setInterval(() => setTimer((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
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
    if (e.key === "Backspace" && !otp[index] && index > 0) inputsRef.current[index - 1].focus();
  };

  return (
    <>
      <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">OTP Verification</h2>
      <p className="text-center text-gray-500 mb-8">
        We have sent a verification code to <br /> <span className="font-bold text-gray-800">+91-{phoneNumber}</span>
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
            className="w-14 h-14 md:w-16 md:h-16 text-center text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6B21] focus:border-[#FF6B21]"
          />
        ))}
      </div>
      <p className="text-center text-sm text-gray-500">
        {timer > 0 ? `Resend Code in ${timer}s` : <a href="#" className="text-[#FF6B21] font-medium">Resend Code</a>}
      </p>
    </>
  );
};

// --- Success Step ---
const SuccessStep = () => (
  <div className="flex flex-col items-center justify-center p-8 transition-opacity duration-300 animate-fade-in">
    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center animate-scale-in mb-6">
      <SuccessCheckIcon />
    </div>
    <p className="text-xl font-semibold text-gray-800">Successfully logged in!</p>
  </div>
);

// --- Main Login Modal ---
const LoginModal = ({ isOpen = false, onClose = () => {}, onLoginSuccess = () => {}, renderInline = false }) => {
  const [step, setStep] = useState("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    if (!isOpen && !renderInline) {
      setTimeout(() => {
        setStep("phone");
        setPhoneNumber("");
        setSessionId(null);
      }, 300);
    }
  }, [isOpen, renderInline]);

  // --- Send OTP ---
  const handleContinue = () => {
    if (phoneNumber.length === 10) {
      const myHeaders = new Headers();
      myHeaders.append("clientId", "13c8d9db3efb464bac9c811ae5960965");
      myHeaders.append("clientSecret", "1fc374d23a4c47bba37189c15942ba84");
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        to: `91${phoneNumber}`,
        expiry: 300,
        otplength: 4,
        authway: "SMS",
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow",
      };

      fetch("https://app.authyo.io/api/v1/auth/sendotp", requestOptions)
        .then((response) => response.json())
        .then((result) => {
          console.log("OTP Sent Response:", result);

          // ✅ Extract correct session identifier (maskId)
          const sid =
            result.sessionId ||
            result.data?.sessionId ||
            result.data?.session_id ||
            result.data?.id ||
            result.data?.results?.[0]?.maskId;

          if (sid) {
            console.log("Session ID (maskId):", sid);
            setSessionId(sid);
            setStep("otp"); // ✅ show OTP input
          } else {
            console.warn("No sessionId found:", result);
            alert(result.message || "Failed to send OTP");
          }
        })
        .catch((error) => {
          console.log("error", error);
          alert("Something went wrong while sending OTP.");
        });
    }
  };

  // --- Verify OTP ---
const handleVerifyOtp = (otp) => {
  if (!sessionId) {
    alert("Session not found. Please resend OTP.");
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("clientId", "13c8d9db3efb464bac9c811ae5960965");
  myHeaders.append("clientSecret", "1fc374d23a4c47bba37189c15942ba84");

  const requestOptions = {
    method: "GET",
    headers: myHeaders,
    redirect: "follow",
  };

  const url = `https://app.authyo.io/api/v1/auth/verifyotp?maskId=${sessionId}&otp=${otp}`;

  fetch(url, requestOptions)
    .then((response) => response.json())
    .then((result) => {
      console.log("Verify OTP Response:", result);

      if (result.success === true && result.data?.status === "VERIFIED") {
        setStep("success");
        setTimeout(() => {
          onLoginSuccess({ firstName: "User", phone: phoneNumber });
          if (!renderInline) onClose();
        }, 1000);
      } else {
        alert(result.message || "Incorrect OTP. Please try again.");
      }
    })
    .catch((error) => {
      console.error("Error verifying OTP:", error);
      alert("Something went wrong while verifying OTP.");
    });
};


  const handleBack = () => setStep("phone");

  if (!isOpen && !renderInline) return null;

  const wrapperClasses = renderInline
    ? "max-w-md mx-auto"
    : "fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-[100]";
  const cardClasses = `${step === "success" ? "p-0" : "p-6 md:p-8"} bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto transition-transform duration-300 animate-slide-up`;

  return (
    <div className={wrapperClasses} onClick={() => { if (!renderInline) onClose(); }}>
      <div className={cardClasses} onClick={(e) => e.stopPropagation()}>
        {step !== "success" && (
          <div className="absolute top-6 left-6">
            <button onClick={step === "phone" ? onClose : handleBack} className="text-gray-500 hover:text-gray-800">
              <BackArrowIcon />
            </button>
          </div>
        )}
        {step === "phone" && <PhoneStep onContinue={handleContinue} phoneNumber={phoneNumber} setPhoneNumber={setPhoneNumber} />}
        {step === "otp" && <OtpStep onVerify={handleVerifyOtp} phoneNumber={phoneNumber} />}
        {step === "success" && <SuccessStep />}
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes scale-in { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.4s ease-out forwards; }
        .animate-scale-in { animation: scale-in 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default LoginModal;
