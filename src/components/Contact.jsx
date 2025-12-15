import React, { useState } from 'react';
import { FiPhone, FiMapPin, FiMail } from 'react-icons/fi';

/* ----------------- Global Styles for Fonts ----------------- */
const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .font-heading {
        font-family: 'Poppins', system-ui, sans-serif;
        font-weight: 600;
      }

      .font-body {
        font-family: 'Inter', system-ui, sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, sans-serif;
        font-weight: 600;
      }
    `,
    }}
  />
);

const Contact = () => {
  const countryCodes = [
    { name: 'IN', code: '+91', flag: '🇮🇳' },
    { name: 'US', code: '+1', flag: '🇺🇸' },
    { name: 'UK', code: '+44', flag: '🇬🇧' },
  ];

  const [countryCode, setCountryCode] = useState(countryCodes[0].code);

  return (
    <div className="bg-white font-body ">
      <GlobalStyles />

      <div className="container mx-auto px-4 pt-20 pb-12 sm:py-16 lg:py-20 ">

        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Title */}
          <div>
            <h1 className="text-3xl sm:text-4xl text-gray-800 mb-4 font-heading">
              Get In Touch
            </h1>
            <p className="text-gray-600 leading-relaxed font-body">
              We're here to help! Reach out to us with any questions, feedback, or inquiries.
            </p>
          </div>

          {/* Form */}
          <div className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-sm">
            <form>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[#FE9D42] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                    Phone
                  </label>

                  {/* Country Code Dropdown */}
                  <div className="flex">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-gray-100 border border-r-0 border-gray-300 rounded-l-md px-3 text-sm focus:outline-none"
                    >
                      {countryCodes.map((country) => (
                        <option key={country.name} value={country.code}>
                          {country.flag} {country.code}
                        </option>
                      ))}
                    </select>

                    <input
                      type="tel"
                      placeholder="Enter Your Phone Number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-r-md bg-white focus:ring-2 focus:ring-[#FE9D42] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[#FE9D42] focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[#FE9D42] focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2 font-body">
                  Write your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write Your Message"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-[#FE9D42] focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FE9D42] text-white font-highlight py-3 px-6 rounded-md cursor-pointer hover:bg-[#E88B36] transition-colors duration-300"
              >
                Send Your Message
              </button>

            </form>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 text-center">
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <FiPhone className="text-3xl text-[#FE9D42] mx-auto mb-4" />
            <h3 className="font-heading text-gray-800">Contact Us</h3>
            <p className="text-gray-600 font-body">+00 123 - 456 - 7890</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <FiMapPin className="text-3xl text-[#FE9D42] mx-auto mb-4" />
            <h3 className="font-heading text-gray-800">Address</h3>
            <p className="text-gray-600 font-body">ABC Complex, New York</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <FiMail className="text-3xl text-[#FE9D42] mx-auto mb-4" />
            <h3 className="font-heading text-gray-800">Email</h3>
            <p className="text-gray-600 font-body">support@yralfoods.com</p>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-80 sm:h-96 bg-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507886!3d-6.194741395511855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f42871d3a5d7%3A0x2e747234664c1f46!2sNational%20Monument!5e0!3m2!1sen!2sid!4v1627888562629!5m2!1sen!2sid"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
