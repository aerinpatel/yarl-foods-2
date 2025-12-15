import React from 'react';

// Importing suitable icons from the react-icons library
import { TbTruckDelivery } from 'react-icons/tb';
import { HiOutlineClock } from 'react-icons/hi';
import { BsMegaphone, BsCreditCard } from 'react-icons/bs';

// An array to hold the data for each feature, making the component clean and scalable
const featuresData = [
  {
    icon: <TbTruckDelivery />,
    title: 'Free Shipping',
    subtitle: 'Free Shipping World Wide',
  },
  {
    icon: <HiOutlineClock />,
    title: '24 x 7 Service',
    subtitle: 'Online Service For 24 x 7',
  },
  {
    icon: <BsMegaphone />,
    title: 'Festival Offer',
    subtitle: 'Super Sale Upto 50% Off',
  },
  {
    icon: <BsCreditCard />,
    title: 'Online Pay',
    subtitle: 'Online Payment Available',
  },
];

const Features = () => {
  return (
    <section className="py-6 sm:py-8 px-2 sm:px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 py-4 sm:py-8 px-2 sm:px-6 bg-gray-100 rounded-lg border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className="text-3xl sm:text-5xl text-orange-500">
                {feature.icon}
              </div>
              {/* Text Content */}
              <div className="text-center sm:text-left">
                <h3 className="text-base sm:text-lg font-bold text-gray-800">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-gray-500">{feature.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
