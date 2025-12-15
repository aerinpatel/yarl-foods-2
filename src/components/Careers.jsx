import React from 'react';

// --- SVG Icons ---
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const EnvelopeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

// --- Main App Component ---
export default function App() {

  return (
    <div className="relative min-h-screen bg-white font-inter overflow-x-hidden">
      
      <div 
        className="absolute top-0 left-0 w-full h-[300px] md:h-[400px] bg-cover bg-center" 
        style={{ backgroundImage: "url('https://placehold.co/1920x1080/FFF8E1/FF9800?text=Food+Pattern')" }} 
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-white opacity-95"></div> 
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        
        {/* Header Section */}
        <div className="max-w-8xl flex flex-col items-center mx-auto text-center lg:mx-0 lg:text-left mb-16">
          <h1 className="text-4xl md:text-5xl font-[poppins] font-semibold text-gray-900 leading-tight">
            Let Your Career Flourish at <span className="text-[#fe9d42] font-[manrope] font-semibold">Yral Foods</span>
          </h1>

          <p className="mt-4 text-lg text-gray-600 font-[inter]">
            Join Our Dynamic Team and Be Part of India's Zestful Journey.
          </p>

          <a href='/joining'>
            <button className="mt-8 px-8 w-[250px] py-3 bg-[#fe9d42] text-white font-manrope font-semibold rounded-lg shadow-md hover:bg-[#fda960] transition duration-300">
              Explore Openings
            </button>
          </a>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">

          {/* Left Column: Contact Information */}
          <div className="w-full lg:w-1/3 flex-shrink-0">
            <div className="bg-[#fe9d42] rounded-3xl p-8 shadow-2xl h-full">
              <h2 className="text-3xl font-[poppins] font-semibold text-white mb-8">Contact Information</h2>

              <div className="space-y-6 font-[inter] text-white">
                <div className="flex items-center gap-4">
                  <PhoneIcon />
                  <span className="text-lg font-medium">+91 854-999-3573</span>
                </div>

                <div className="flex items-center gap-4">
                  <EnvelopeIcon />
                  <span className="text-lg font-medium">careers@yralfoods.com</span>
                </div>

                <div className="flex items-start gap-4">
                  <MapPinIcon />
                  <span className="text-lg font-medium leading-relaxed">
                    lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Careers Form */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl h-full">
              <h2 className="text-3xl text-center font-[poppins] font-semibold text-blue-900 mb-8">
                Careers: Taste Success With Us
              </h2>

              <form className="space-y-6 font-[inter]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input type="text" id="name" placeholder="John Carter"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" id="email" placeholder="example@email.com"
                      className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="resume-upload" className="block text-sm font-medium text-gray-700 mb-2">Upload Resume</label>
                    <label htmlFor="resume-upload" className="w-full px-4 py-3 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer">
                      <PlusIcon />
                      <span className="ml-2 font-[manrope] font-semibold text-gray-500">Upload Resume</span>
                    </label>
                    <input id="resume-upload" name="resume-upload" type="file" className="sr-only" />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <div className="flex">
                      <span className="inline-flex items-center px-4 py-3 bg-gray-100 rounded-l-lg text-gray-500">+91</span>
                      <input type="tel" id="phone" placeholder="0000000000"
                        className="w-full px-4 py-3 bg-gray-100 rounded-r-lg focus:ring-orange-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Position:</label>
                  <input id="message" type="text" placeholder="Please type your message here..."
                    className="w-full px-4 py-3 bg-gray-100 rounded-lg focus:ring-orange-500"
                  />
                </div>

                <div>
                  <button type="submit"
                    className="w-full px-8 py-3 bg-blue-900 text-white font-[manrope] font-semibold rounded-lg hover:bg-blue-800">
                    Submit
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
