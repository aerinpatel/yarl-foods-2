import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

// Reuse your InputField component
const InputField = ({ label, placeholder, id, value, onChange }) => (
  <div className="grid grid-cols-1 md:grid-cols-4 items-center gap-2 md:gap-4">
    <label htmlFor={id} className="text-gray-700 font-medium text-sm">
      {label}
    </label>
    <input
      type="text"
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="md:col-span-3 w-full px-4 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-orange-200 transition-shadow"
    />
  </div>
);

const BankDetailsPage = () => {
  const [bankData, setBankData] = useState({
    accountNumber: "",
    bankName: "",
    holderName: "",
    swiftCode: "",
    ifscCode: "",
    paypalEmail: "",
  });

  const userId = localStorage.getItem("userId"); // logged-in user

  // Load existing bank/payment data from Firestore
  useEffect(() => {
    const fetchBankDetails = async () => {
      if (!userId) return;
      const userRef = doc(db, "users", userId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        if (data.bankDetails) setBankData(data.bankDetails);
      }
    };
    fetchBankDetails();
  }, [userId]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setBankData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    if (!userId) return;
    const userRef = doc(db, "users", userId);
    try {
      await updateDoc(userRef, { bankDetails: bankData });
      alert("Bank/Payment details saved successfully!");
    } catch (error) {
      console.error("Error saving bank details:", error);
      alert("Failed to save details. Try again.");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Bank Details</h1>
      <div className="space-y-6">
        <InputField
          id="accountNumber"
          label="Bank Account Number"
          placeholder="Enter Bank Account Number"
          value={bankData.accountNumber}
          onChange={handleChange}
        />
        <InputField
          id="bankName"
          label="Bank Name"
          placeholder="Enter Bank Name"
          value={bankData.bankName}
          onChange={handleChange}
        />
        <InputField
          id="holderName"
          label="Holder Name"
          placeholder="Enter Bank Holder Name"
          value={bankData.holderName}
          onChange={handleChange}
        />
        <InputField
          id="swiftCode"
          label="Swift"
          placeholder="Enter Swift Code"
          value={bankData.swiftCode}
          onChange={handleChange}
        />
        <InputField
          id="ifscCode"
          label="IFSC"
          placeholder="Enter IFSC Code"
          value={bankData.ifscCode}
          onChange={handleChange}
        />
      </div>

      <h2 className="text-xl font-bold text-gray-800 mt-10 mb-6 pt-6 border-t">Payment Details</h2>
      <div className="space-y-6">
        <InputField
          id="paypalEmail"
          label="Paypal Email"
          placeholder="Enter Paypal Email"
          value={bankData.paypalEmail}
          onChange={handleChange}
        />
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={handleSave}
          className="bg-orange-500 text-white font-bold py-2.5 px-8 rounded-md hover:bg-orange-600 transition-colors"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default BankDetailsPage;
