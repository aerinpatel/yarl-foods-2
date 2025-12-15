import React from 'react';
import { Check, Circle } from 'lucide-react';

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

export default function OrderTracking() {
  const trackingSteps = [
    { label: 'Dispatched from India warehouse', completed: true },
    { label: 'Order confirmed', completed: false },
    { label: 'In transit', completed: false },
    { label: 'Out for delivery', completed: false },
    { label: 'Delivered', completed: false }
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 font-body">
      <GlobalStyles />

      <div className="w-full max-w-md pt-15 lg:pt-0">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl text-center mb-6 text-gray-900 font-heading">
          Dispatched from India
          <br />
          warehouse
        </h2>

        {/* Plane Icon */}
        <div className="flex justify-center mb-8">
          <svg
            className="w-24 h-24 md:w-32 md:h-32 text-[#FE9D42]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
        </div>

        {/* Expected Date */}
        <div className="bg-gray-900 text-white rounded-lg p-4 mb-8 text-center">
          <p className="text-sm md:text-base">
            Expected by:{' '}
            <span className="font-highlight">
              24 November, Sunday
            </span>
          </p>
        </div>

        {/* Tracking Steps */}
        {/* Mobile/Tablet - Vertical Layout */}
        <div className="space-y-1 lg:hidden">
          {trackingSteps.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              {/* Icon */}
              <div className="flex flex-col items-center mt-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step.completed
                      ? 'bg-[#FE9D42]'
                      : index === 1
                      ? 'border-2 border-[#FE9D42] bg-white'
                      : 'bg-gray-200'
                  }`}
                >
                  {step.completed ? (
                    <Check className="w-5 h-5 text-white" strokeWidth={3} />
                  ) : index === 1 ? (
                    <Circle
                      className="w-3 h-3 text-[#FE9D42]"
                      fill="currentColor"
                    />
                  ) : null}
                </div>
                {index < trackingSteps.length - 1 && (
                  <div
                    className={`w-0.5 h-8 ${
                      index === 0 ? 'bg-gray-300' : 'bg-gray-200'
                    }`}
                  ></div>
                )}
              </div>

              {/* Label */}
              <div className="flex-1 py-1">
                <p
                  className={`text-sm md:text-base ${
                    step.completed
                      ? 'text-gray-900 font-medium'
                      : index === 1
                      ? 'text-gray-700'
                      : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Laptop/Desktop - Horizontal Layout */}
        <div className="hidden lg:block">
          <div className="flex items-start justify-between gap-4">
            {trackingSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                {/* Icon */}
                <div className="flex items-center w-full mb-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      step.completed
                        ? 'bg-[#FE9D42]'
                        : index === 1
                        ? 'border-2 border-[#FE9D42] bg-white'
                        : 'bg-gray-200'
                    }`}
                  >
                    {step.completed ? (
                      <Check className="w-6 h-6 text-white" strokeWidth={3} />
                    ) : index === 1 ? (
                      <Circle
                        className="w-4 h-4 text-[#FE9D42]"
                        fill="currentColor"
                      />
                    ) : null}
                  </div>
                  {index < trackingSteps.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 mx-2 ${
                        index === 0 ? 'bg-gray-300' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>

                {/* Label */}
                <div className="text-center">
                  <p
                    className={`text-sm ${
                      step.completed
                        ? 'text-gray-900 font-medium'
                        : index === 1
                        ? 'text-gray-700'
                        : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
