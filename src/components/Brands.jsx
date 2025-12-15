import React from 'react';

const brandsData = [
  { id: 1, imageUrl: 'brand1.png', alt: 'Retro Brand' },
  { id: 2, imageUrl: 'brand2.png', alt: 'Vintage Brand' },
  { id: 3, imageUrl: 'brand3.png', alt: 'Creatives Brand' },
  { id: 4, imageUrl: 'brand1.png', alt: 'Design Brand' },
  { id: 5, imageUrl: 'brand2.png', alt: 'Retro Logo Brand' },
  { id: 6, imageUrl: 'brand3.png', alt: 'Hipster Brand' },
];

const Brands = () => {
  return (
    <section className="py-6 sm:py-10">
      <div className="container mx-auto px-2 sm:px-4">
        {/* --- Flex container for logos --- */}
        <div className="flex flex-wrap justify-center items-center -mx-2 sm:-mx-4">
          {brandsData.map((brand, index) => (
            <div
              key={brand.id}
              className={`
                w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 px-2 sm:px-4 py-2
                ${index > 1 ? 'hidden sm:block' : ''}
              `}
            >
              <img
                src={brand.imageUrl}
                alt={brand.alt}
                className="mx-auto h-20 sm:h-36 object-contain filter cursor-pointer grayscale opacity-60 transition-all duration-300 ease-in-out hover:grayscale-0 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
