import React, { useState } from 'react';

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

// FAQ Data
const faqData = [
  {
    question: "How do I protect my personal information when shopping online?",
    answer:
      "Use secure websites (look for 'https' in the URL), avoid public Wi-Fi for sensitive transactions, regularly update passwords, and be cautious about sharing unnecessary personal information. Additionally, consider using a VPN for extra security.",
  },
  {
    question: "What is the difference between refurbished and new products?",
    answer:
      "New products are unused and in original condition. Refurbished products are pre-owned, inspected, repaired, and certified to be fully functional, usually with a limited warranty.",
  },
  {
    question: "How can I find out about product recalls?",
    answer:
      "Check government websites like CPSC in the US or visit the manufacturer’s official website for recall information.",
  },
  {
    question: "Can I cancel an order after it has been placed?",
    answer:
      "Most sellers allow cancellation shortly after ordering, but once the item is shipped, cancellation is usually not possible. You may then initiate a return after receiving the item.",
  },
  {
    question: "What should I do if a product arrives damaged?",
    answer:
      "Contact the seller immediately and provide photos of the damaged product and packaging. Most sellers offer a replacement or refund.",
  },
];

// FAQ Item Component
const FaqItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="bg-gray-50 p-5 rounded-lg shadow-sm">
      <button
        className="w-full flex justify-between items-center cursor-pointer text-left focus:outline-none"
        onClick={onClick}
      >
        <span
          className={`text-md font-highlight ${
            isOpen ? 'text-[#FE9D42]' : 'text-gray-800 hover:text-[#FE9D42]'
          } transition-colors duration-300`}
        >
          {question}
        </span>

        <svg
          className={`w-5 h-5 transform transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-[#FE9D42]' : 'text-gray-500'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>

      {isOpen && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-gray-600 leading-relaxed font-body">{answer}</p>
        </div>
      )}
    </div>
  );
};

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8 pt-18 lg:pt-0">
      <GlobalStyles />

      <div className="max-w-7xl w-full mx-auto">
        <h1 className="text-3xl sm:text-4xl font-heading text-center mb-8 text-gray-900">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
