import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// --- DUMMY DATA ---
const testimonials = [
  {
    name: "Mark Junco",
    title: "Designer",
    quote:
      "You know how this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Jessica Lane",
    title: "Developer",
    quote:
      "You know how this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Amit Sharma",
    title: "Entrepreneur",
    quote:
      "I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth.",
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Sophia Wong",
    title: "Artist",
    quote:
      "Great service, authentic products, and delivery is always on time! Feels like home in every bite.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
];

const TestimonialCard = ({ name, title, quote, image }) => (
  <div className="flex flex-col sm:flex-row items-center sm:items-start text-center font-[Inter] sm:text-left gap-6 px-4">
    {/* --- Left side: Image + Name + Title --- */}
    <div className="flex flex-col items-center flex-shrink-0">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full object-cover shadow-md"
      />
      <h4 className="text-[#fe9d42] font-bold mt-4">{name}</h4>
      <p className="text-gray-400 text-sm">{title}</p>
    </div>

    {/* --- Right side: Quote --- */}
    <div className="flex items-center sm:items-start flex-1">
      <p className="text-gray-600 italic">"{quote}"</p>
    </div>
  </div>
);

const About = () => {
  // Slick settings
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-white font-serif pt-14 lg:pt-0">
      <div className="container mx-auto">
        <div className="py-12 md:py-16">
          {/* --- Hero Section --- */}
          <div className="relative max-w-6xl mx-auto bg-gray-100 h-64 sm:h-80 md:h-96 flex items-center justify-center text-center overflow-hidden">
            <img
              src="poster1.png"
              alt="Hero Poster"
              className="absolute top-0 left-0 w-full h-full object-cover object-center"
            />
          </div>

          {/* --- Content Section --- */}
          <div className="max-w-6xl mx-auto mt-12 md:mt-16">
            <h2 className="text-2xl md:text-3xl font-[Poppins] font-bold text-gray-800 leading-tight ">
              Where Every Bite Tells an Indian Story
            </h2>
            {/* CHANGED: removed mx-auto so content starts from left */}
            <div className="max-w-3xl mt-6 text-gray-600 space-y-4 leading-relaxed font-[Inter] text-justify p-3 md:p-0">
              <p>Yral Foods</p>

              <p>
                We deliver authentic Indian dry snacks, long shelf-life sweets,
                ready-to-eat meals, spices, dry fruits, breakfast items, and
                premium Indian tea and coffee, all hygienically packed and
                FSSAI-certified straight from India to your door at an Indian
                MRP. We serve both B2B and B2C customers in the United Kingdom,
                the United States, Canada, Australia and many more!
              </p>
            </div>
          </div>

          {/* --- Testimonials Section --- */}
          <div className="mt-20 md:mt-24 text-center bg-gray-100 max-w-9xl mx-auto p-8">
            <span className="text-[#fe9d42] font-[Poppins] font-semibold">
              Latest Testimonials
            </span>
            <h3 className="text-3xl md:text-4xl font-[Poppins] font-bold text-gray-800 mt-2">
              WHAT PEOPLE SAY
            </h3>
            <div className="w-20 h-1 bg-[#fe9d42] mx-auto mt-4 mb-12"></div>

            <div className="max-w-5xl mx-auto">
              <Slider {...settings}>
                {testimonials.map((testimonial, index) => (
                  <TestimonialCard key={index} {...testimonial} />
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
