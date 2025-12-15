import React, { useState } from 'react';
import { 
  Building2, 
  User, 
  CreditCard, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  UploadCloud,
  AlertCircle,
  X,
} from 'lucide-react';

// --- Helper Components Definition ---    

/**
 * Custom Input Field component
 */
const InputField = ({ label, name, type = "text", value, onChange, placeholder, required = false, icon }) => (
  <div className="relative">
    <label className="block text-sm font-[manrope] font-semibold text-slate-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {type === 'textarea' ? (
        <textarea
          name={name}
          rows="2"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#fe9d42] focus:border-[#fe9d42] outline-none transition-all placeholder-slate-400 font-[inter]"
        ></textarea>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#fe9d42] focus:border-[#fe9d42] outline-none transition-all placeholder-slate-400 font-[inter]"
        />
      )}
      {icon && <div className="absolute right-3 top-2.5">{icon}</div>}
    </div>
  </div>
);


/**
 * Progress Step Indicator component
 */
const StepIndicator = ({ step, currentStep, icon, label }) => {
  const isActive = step === currentStep;
  const isCompleted = step < currentStep;

  return (
    <div className="flex flex-col items-center relative z-10">
      <div 
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
          isActive 
            ? 'bg-[#fe9d42] border-[#fe9d42] text-white shadow-lg scale-110' 
            : isCompleted 
              ? 'bg-green-500 border-green-500 text-white' 
              : 'bg-white border-slate-300 text-slate-400'
        }`}
      >
        {isCompleted ? <CheckCircle size={20} /> : icon}
      </div>
      <span className={`
        text-xs mt-2 whitespace-nowrap transition-colors
        font-[manrope] font-semibold
        ${isActive ? 'text-[#fe9d42]' : isCompleted ? 'text-green-600' : 'text-slate-400'}
      `}>
        {label}
      </span>
    </div>
  );
};


/**
 * Main Application Component (App)
 */
export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [notification, setNotification] = useState(null); // State for custom notification
  const [formData, setFormData] = useState({
    companyName: '',
    tradeName: '',
    businessType: '',
    taxId: '',
    // --- NEW: Added GST Number field ---
    gstNo: '',
    // -----------------------------------
    website: '',
    contactName: '',
    contactTitle: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    state: '', 
    country: '',
    bankName: '',
    accountHolder: '',
    accountNumber: '',
    swiftCode: '',
    currency: 'USD',
    agreeTerms: false,
    // Note: Document upload is simulated
  });

  const totalSteps = 3;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  // Custom Toast/Notification logic
  const showNotification = (message, type = 'error') => {
    setNotification({ message, type });
    // Hide notification after 4 seconds
    setTimeout(() => setNotification(null), 4000);
  };

  const validateStep = (step) => {
    // Basic validation simulation - checks if key required fields are not empty
    if (step === 1) {
      // --- Updated Step 1 Validation to include GST Number ---
      if (!formData.companyName || !formData.taxId || !formData.businessType || !formData.gstNo) {
        showNotification("Please fill in the Company Name, Tax ID, Business Type, AND GST Number.", 'error');
        return false;
      }
      // --------------------------------------------------------
    }
    if (step === 2) {
      if (!formData.email || !formData.contactName || !formData.address || !formData.city || !formData.zipCode || !formData.state) {
        showNotification("Please fill in Contact Name, Email, and the full Address fields.", 'error');
        return false;
      }
    }
    if (step === 3) {
      if (!formData.bankName || !formData.accountNumber || !formData.agreeTerms) {
        showNotification("Please fill in Bank Name, Account Number, and agree to the Terms.", 'error');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps + 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(3)) {
      setIsSubmitted(true);
      // In a real application, you would send formData to the server here
      // console.log('Form Submitted:', formData);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-[inter]">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-[poppins] font-semibold text-slate-800 mb-2">Registration Successful!</h2>
          <p className="text-slate-600 mb-6 font-[inter]">
            Thank you for registering as a vendor. Our team will review your application and contact you within 2-3 business days.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-3 px-4 bg-[#fe9d42] hover:bg-[#fda960] text-white rounded-lg transition-colors shadow-lg font-[manrope] font-semibold"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-[inter] text-slate-800">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center pt-5 lg:pt-0">
          <h1 className="text-4xl font-extrabold font-[poppins] text-[#fe9d42] tracking-tight">
            Vendor Application
          </h1>
          <p className="mt-2 text-slate-600 text-lg font-[inter]">
            Complete your registration in three quick steps.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Progress Bar */}
          <div className="bg-white border-b border-slate-200 p-6">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              <StepIndicator step={1} currentStep={currentStep} icon={<Building2 size={20} />} label="Company" />
              <div className={`h-1 flex-1 mx-4 rounded-full transition-colors duration-500 ${currentStep > 1 ? 'bg-[#fe9d42]' : 'bg-slate-300'}`}></div>
              
              <StepIndicator step={2} currentStep={currentStep} icon={<User size={20} />} label="Contact" />
              <div className={`h-1 flex-1 mx-4 rounded-full transition-colors duration-500 ${currentStep > 2 ? 'bg-[#fe9d42]' : 'bg-slate-300'}`}></div>
              
              <StepIndicator step={3} currentStep={currentStep} icon={<CreditCard size={20} />} label="Financial" />
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8 sm:p-12">
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="border-b border-slate-100 pb-4 mb-6">
                    <h2 className="text-2xl font-[poppins] font-semibold text-slate-800">
                      1. Company Details
                    </h2>
                    <p className="text-md text-slate-500 font-[inter]">
                      Tell us about your business entity.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                      label="Legal Company Name" 
                      name="companyName" 
                      value={formData.companyName} 
                      onChange={handleChange} 
                      placeholder="e.g. Acme Industries Ltd."
                      required
                    />
                    <InputField 
                      label="Doing Business As (DBA)" 
                      name="tradeName" 
                      value={formData.tradeName} 
                      onChange={handleChange} 
                      placeholder="Trading Name (Optional)"
                    />
                    
                    <div>
                      <label className="block text-sm font-[manrope] font-semibold text-slate-700 mb-1">
                        Business Type <span className="text-red-500">*</span>
                      </label>
                      <select 
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#fe9d42] focus:border-[#fe9d42] outline-none transition-all font-[inter]"
                      >
                        <option value="" disabled>Select Type...</option>
                        <option value="corporation">Corporation</option>
                        <option value="llc">LLC (Limited Liability Company)</option>
                        <option value="partnership">Partnership</option>
                        <option value="sole_proprietorship">Sole Proprietorship</option>
                        <option value="non_profit">Non-Profit</option>
                      </select>
                    </div>

                    <InputField 
                      label="Tax ID / VAT Number" 
                      name="taxId" 
                      value={formData.taxId} 
                      onChange={handleChange} 
                      placeholder="XX-XXXXXXX"
                      required
                      icon={<AlertCircle size={16} className="text-slate-400" />}
                    />
                    
                    {/* --- NEW GST NUMBER INPUT --- */}
                    <InputField 
                      label="GST Number (Goods & Services Tax)" 
                      name="gstNo" 
                      value={formData.gstNo} 
                      onChange={handleChange} 
                      placeholder="15-digit alphanumeric code"
                      required
                    />
                    {/* ---------------------------- */}
                    
                    <InputField 
                      label="Company Website" 
                      name="website" 
                      value={formData.website} 
                      onChange={handleChange} 
                      placeholder="https://www.example.com"
                      type="url"
                    />

                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="border-b border-slate-100 pb-4 mb-6">
                    <h2 className="text-2xl font-[poppins] font-semibold text-slate-800">
                      2. Contact & Address
                    </h2>
                    <p className="text-md text-slate-500 font-[inter]">
                      Who should we contact regarding orders and logistics?
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                      label="Primary Contact Name" 
                      name="contactName" 
                      value={formData.contactName} 
                      onChange={handleChange} 
                      required
                    />
                    <InputField 
                      label="Job Title" 
                      name="contactTitle" 
                      value={formData.contactTitle} 
                      onChange={handleChange} 
                    />
                    <InputField 
                      label="Email Address" 
                      name="email" 
                      type="email"
                      value={formData.email} 
                      onChange={handleChange} 
                      required
                    />
                    <InputField 
                      label="Phone Number" 
                      name="phone" 
                      type="tel"
                      value={formData.phone} 
                      onChange={handleChange} 
                    />
                    
                    <div className="md:col-span-2">
                      <InputField 
                        label="Address Line 1" 
                        name="address"
                        type="textarea"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Street Address, Suite, Unit..."
                        required
                      />
                    </div>

                    <InputField 
                      label="City" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleChange} 
                      required
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <InputField 
                        label="State/Province" 
                        name="state" 
                        value={formData.state} 
                        onChange={handleChange} 
                        required
                      />
                      <InputField 
                        label="Zip/Postal Code" 
                        name="zipCode" 
                        value={formData.zipCode} 
                        onChange={handleChange} 
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="border-b border-slate-100 pb-4 mb-6">
                    <h2 className="text-2xl font-[poppins] font-semibold text-slate-800">
                      3. Financial & Compliance
                    </h2>
                    <p className="text-md text-slate-500 font-[inter]">
                      Setup your preferred payout method.
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                    <div className="mt-1 text-blue-600">
                      <AlertCircle size={20} />
                    </div>
                    <div className="text-sm text-blue-800 font-[inter]">
                      <strong className="font-[manrope] font-semibold">Secure Transmission:</strong> Your banking information is encrypted and stored securely. We only use this for vendor payouts.
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                      label="Bank Name" 
                      name="bankName" 
                      value={formData.bankName} 
                      onChange={handleChange} 
                      required
                    />
                    <InputField 
                      label="Account Holder Name" 
                      name="accountHolder" 
                      value={formData.accountHolder} 
                      onChange={handleChange} 
                      required
                    />
                    <InputField 
                      label="Account Number / IBAN" 
                      name="accountNumber" 
                      value={formData.accountNumber} 
                      onChange={handleChange} 
                      required
                    />
                    <InputField 
                      label="SWIFT / BIC Code" 
                      name="swiftCode" 
                      value={formData.swiftCode} 
                      onChange={handleChange} 
                    />
                  </div>

                  <div className="mt-8">
                    <label className="block text-sm font-[manrope] font-semibold text-slate-700 mb-2">
                      Required Documents (W-9 / W-8BEN)
                    </label>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                      <UploadCloud className="mx-auto h-10 w-10 text-slate-400 mb-2" />
                      <p className="text-sm font-[manrope] font-semibold text-slate-700">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-slate-500 mt-1 font-[inter]">
                        PDF, JPG, or PNG (Max 5MB)
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 text-[#fe9d42] focus:ring-[#fe9d42] border-gray-300 rounded-md"
                      />
                      <span className="text-sm text-slate-600 font-[inter]">
                        I certify that the information provided is true and accurate. I agree to the{' '}
                        <a href="#" className="text-[#fe9d42] hover:underline font-[manrope] font-semibold">
                          Vendor Terms of Service
                        </a>{' '}
                        and{' '}
                        <a href="#" className="text-[#fe9d42] hover:underline font-[manrope] font-semibold">
                          Privacy Policy
                        </a>.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="mt-10 pt-6 border-t border-slate-200 flex justify-between items-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className={`flex items-center px-6 py-2.5 rounded-lg font-[manrope] font-semibold transition-all ${
                    currentStep === 1 
                      ? 'text-slate-400 cursor-not-allowed' 
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <ChevronLeft size={20} className="mr-2" />
                  Back
                </button>

                {currentStep < totalSteps ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center px-6 py-2.5 bg-[#fe9d42] text-white rounded-lg font-[manrope] font-semibold shadow-md hover:bg-[#fda960] focus:ring-4 focus:ring-[#fda960] transition-all"
                  >
                    Next Step
                    <ChevronRight size={20} className="ml-2" />
                  </button>
                ) : (
                  <button
                    type="submit" 
                    onClick={handleSubmit}
                    disabled={!formData.agreeTerms}
                    className={`flex items-center px-8 py-2.5 rounded-lg font-[manrope] font-semibold shadow-md transition-all ${
                      formData.agreeTerms
                        ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-4 focus:ring-green-100'
                        : 'bg-slate-300 text-white cursor-not-allowed'
                    }`}
                  >
                    Submit Application
                    <CheckCircle size={20} className="ml-2" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* --- Custom Notification/Toast UI --- */}
      {notification && (
        <div 
          className={`fixed bottom-5 right-5 p-4 rounded-lg shadow-xl max-w-sm w-full transition-all duration-300 z-50 transform ${
            notification.type === 'error' 
              ? 'bg-red-500 text-white' 
              : 'bg-green-500 text-white'
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="font-[manrope] font-semibold text-sm">
              {notification.type === 'error' && <AlertCircle size={20} className="inline mr-2" />}
              {notification.message}
            </span>
            <button onClick={() => setNotification(null)} className="ml-4 p-1 rounded-full hover:bg-white/20">
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
