import React from 'react';
import { Layers } from 'lucide-react';

const PartnerLogos = [
  { name: "Global Logistics Co.", logo: "https://placehold.co/150x60/f8f8f8/1f2937?text=Global+Logistics", category: "Transportation" },
  { name: "Tech Solutions Inc.", logo: "https://placehold.co/150x60/f8f8f8/1f2937?text=Tech+Solutions", category: "Software" },
  { name: "Nexus Manufacturing", logo: "https://placehold.co/150x60/f8f8f8/1f2937?text=Nexus+Mfg", category: "Production" },
  { name: "Eco Supply Chain", logo: "https://placehold.co/150x60/f8f8f8/1f2937?text=Eco+Supply", category: "Sustainability" },
  { name: "Apex Financial Group", logo: "https://placehold.co/150x60/f8f8f8/1f2937?text=Apex+Financial", category: "Finance" },
  { name: "Quantum Innovations", logo: "https://placehold.co/150x60/f8f8f8/1f2937?text=Quantum+Innov", category: "Technology" },
];

const PartnerSection = () => (
  <div className="p-8 sm:p-12 space-y-10 font-[inter]">
    <div className="text-center max-w-2xl mx-auto pt-10 lg:pt-0">
      <h2 className="text-3xl font-[poppins] font-semibold text-[#fe9d42]">
        Our Valued Partners
      </h2>
      <p className="mt-4 text-slate-600 text-lg">
        Collaboration is the key to our success. Meet the companies that power our operations and share our commitment to excellence.
      </p>
    </div>

    <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl shadow-inner">
      <h3 className="text-xl font-[poppins] font-semibold text-slate-800 mb-4 flex items-center">
        <Layers size={20} className="mr-2 text-[#fe9d42]" />
        Partner Network Overview
      </h3>
      <p className="text-slate-600">
        Our partner ecosystem spans across logistics, technology, manufacturing, and financial services, ensuring robust, end-to-end supply chain capabilities.
      </p>
    </div>

    <div className="space-y-6">
      <h3 className="text-xl font-[poppins] font-semibold text-slate-800 border-b pb-2">
        Featured Partners
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 justify-center">
        {PartnerLogos.map((partner) => (
          <div
            key={partner.name}
            className="flex flex-col items-center p-3 border border-slate-200 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
          >
            <img 
              src={partner.logo} 
              alt={`${partner.name} Logo`} 
              className="w-full h-12 object-contain mb-2 rounded-md" 
              onError={(e) => { 
                e.target.onerror = null; 
                e.target.src = 'https://placehold.co/150x60/f8f8f8/1f2937?text=Logo'; 
              }}
            />
            <p className="text-xs font-[inter] font-medium text-slate-700 text-center">
              {partner.name}
            </p>
            <span className="text-xs text-slate-500 mt-1 px-2 py-0.5 bg-slate-100 rounded-full font-[manrope] font-semibold">
              {partner.category}
            </span>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-10 pt-6 border-t border-slate-200 text-center">
      <h3 className="text-xl font-[poppins] font-semibold text-slate-800 mb-3">
        Join Our Network
      </h3>
      <p className="text-slate-600 max-w-lg mx-auto mb-4">
        Interested in becoming a vendor? Click the tab above to start your registration process.
      </p>
      <button 
        onClick={() => window.location.reload()} // Simplified action for demo
        className="inline-flex items-center px-6 py-3 bg-[#fe9d42] text-white rounded-lg shadow-md hover:bg-[#fda960] transition-colors font-[manrope] font-semibold"
      >
        Explore Vendor Program
      </button>
    </div>
  </div>
);

export default PartnerSection;
