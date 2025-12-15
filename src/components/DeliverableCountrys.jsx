import React from 'react';
import { Globe, Truck, CheckCircle } from 'lucide-react';

/* ----------------- Global Styles for Fonts ----------------- */
const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@600;700&family=Poppins:wght@500;600&display=swap');

      .font-heading {
        font-family: 'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600; /* Semibold */
      }

      .font-body {
        font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 400;
      }

      .font-highlight {
        font-family: 'Manrope', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        font-weight: 600; /* Semibold */
      }
    `,
    }}
  />
);

// Define the delivery countries data.
const deliveryCountries = [
  { name: 'United States', code: 'US', imgSrc: '/download.png' },
  { name: 'United Kingdom', code: 'UK', imgSrc: '/download (1).png' },
  { name: 'Australia', code: 'AU', imgSrc: '/download (2).png' },
  { name: 'India', code: 'IN', imgSrc: '/download (3).png' },
  { name: 'Canada', code: 'CA', imgSrc: '/download (4).png' },
  { name: 'Eurozone (Selected EU)', code: 'EU', imgSrc: '/Flag_of_Europe.svg' },
  { name: 'Netherlands', code: 'NL', imgSrc: '/download (5).png' },
];

const DeliverableCountriesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <GlobalStyles />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-12 lg:pt-2">
        {/* Page Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-gray-900 inline-block relative pb-2 font-heading mt-8 lg:mt-0">
            Global Delivery Destinations
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 w-20 bg-[#FE9D42] rounded-full"></span>
          </h1>
          <p className="mt-4 text-xl text-gray-600 font-body">
            Bringing the authentic taste of India to your doorstep, wherever you are.
          </p>
        </div>

        {/* Delivery Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Shipping Explanation Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-4">
                <Truck className="text-[#FE9D42]" size={24} />
                <h2 className="text-2xl text-gray-800 font-heading">
                  Our Shipping Promise
                </h2>
              </div>
              <p className="text-gray-600 mb-4 font-body">
                We use trusted international carriers to ensure your order arrives safely and fresh. All
                packages are meticulously packed to withstand transit.
              </p>
              <ul className="space-y-3 text-gray-700 font-body">
                <li className="flex items-start">
                  <CheckCircle
                    size={18}
                    className="text-green-500 mt-1 mr-2 flex-shrink-0"
                  />
                  <span>Door-to-door tracking for all shipments.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle
                    size={18}
                    className="text-green-500 mt-1 mr-2 flex-shrink-0"
                  />
                  <span>Customs paperwork handled by our logistics team.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle
                    size={18}
                    className="text-green-500 mt-1 mr-2 flex-shrink-0"
                  />
                  <span>Estimated delivery in 4 to 15 business days.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Countries Grid */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl text-gray-800 mb-6 flex items-center font-heading">
                <Globe className="mr-2 text-[#FE9D42]" size={24} />
                Supported Countries
              </h2>

              {/* Country Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {deliveryCountries.map((country) => (
                  <div
                    key={country.code}
                    className="flex flex-col items-center justify-center p-4 bg-gray-50/70 hover:bg-[#FFF6EB] rounded-xl transition duration-300 transform hover:scale-[1.02] cursor-pointer border border-gray-200 shadow-sm"
                  >
                    <div className="w-12 h-12 mb-2 rounded-full overflow-hidden shadow-md border border-gray-100">
                      <img
                        src={country.imgSrc}
                        alt={`Flag of ${country.name}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://placehold.co/48x48/fe9d42/ffffff?text=${country.code}`;
                          e.target.className =
                            'w-full h-full object-cover p-1 text-xs font-bold';
                        }}
                      />
                    </div>

                    <h3 className="text-base text-gray-800 text-center leading-tight font-highlight">
                      {country.name}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* Custom/Bulk Order CTA */}
            <div className="mt-8 p-6 bg-[#FFF6EB] border-l-4 border-[#FE9D42] rounded-r-lg shadow-md">
              <h3 className="text-xl text-gray-800 font-heading">
                Don&apos;t see your country?
              </h3>
              <p className="mt-2 text-gray-700 font-body">
                For destinations not listed above, or for bulk/wholesale orders, please contact our
                international sales team directly for a custom quote.
              </p>
              <a
                href="#"
                className="mt-4 inline-block text-[#FE9D42] hover:text-[#E88B36] font-highlight transition duration-150"
              >
                Contact Us for Custom Shipping &rarr;
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DeliverableCountriesPage;
