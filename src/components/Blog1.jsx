import React from 'react';

const Blog1 = () => {
  // In a real app, this data would come from a CMS or API based on the URL slug
  const post = {
    title: 'Elevate Your Space: The Art Of Stylish Furnishing!',
    date: '07 May 2024 09:45 AM',
    author: 'admin',
    image: 'poster1.png', // Using the same image from your blog list
    content: [
      "When it comes to furnishing our homes, we all desire furniture of the highest quality that not only enriches our living spaces but also stands the test of time. Opting for superior craftsmanship and materials isn't just about aesthetics; it's a smart investment in comfort and durability. Quality furniture lasts, sparing us the inconvenience of frequent replacements or repairs. The meticulous attention to detail and superior materials in well-crafted pieces not only bolster their resilience but also amplify the overall visual appeal of our homes.",
      "The hallmark of high-quality furniture is often the use of top-tier materials. Be it solid wood, genuine leather, or premium fabric, these materials not only exude opulence but also demonstrate their longevity. Solid wood furniture, renowned for its enduring charm, is both robust and timeless. Genuine leather upholstery adds an air of elegance and grace while ensuring a long lifespan. Choosing furniture crafted from these superior materials elevates your home into a realm of enduring elegance.",
      "A striking feature of the best-quality furniture is its timeless design. These pieces transcend trends, boasting designs that effortlessly blend with diverse interior styles. Their inherent balance, proportion, and harmony ensure they seamlessly complement classic, contemporary, or eclectic themes. This timeless allure imparts an air of luxury and refinement, endowing your living space with a sophisticated charm.",
      "Comfort is never compromised in the creation of high-quality furniture. Ergonomics take center stage, ensuring ample support and cushioning. Whether it's a plush sofa, a snug armchair, or a meticulously crafted bed, prioritizing comfort results in furniture that invites relaxation and rejuvenation. Thoughtfully selected materials, meticulous construction, and a dedication to detail transform these pieces into sources of comfort and delight.",
      "The value of high-quality furniture extends far beyond the present. Their durability and timeless beauty ensure they retain their worth over time. Often, sustainable practices accompany high-quality furniture, with manufacturers embracing eco-friendly materials and production methods. By opting for the best quality, you're not just shaping a stunning and comfortable home but also contributing to a sustainable future.",
      "To conclude, choosing the best-quality furniture is a decision laden with advantages. From enduring durability and timeless designs to superior materials and unparalleled comfort, these pieces transform your living space into a sanctuary of luxury. By selecting furniture that champions quality and sustainability, you're embarking on a lasting investment that promises years of enjoyment. Invest in choosing furniture that aligns with your tastes and requirements, and transform your space into an embodiment of your refined lifestyle."
    ]
  };

  return (
    <div className="bg-white font-sans">
      <div className="container mx-auto max-w-9xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <article>
          {/* Featured Image */}
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-auto object-cover mb-8" 
          />

          {/* Post Header */}
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight uppercase leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-gray-500">
              {post.date} | Posted by: {post.author}
            </p>
          </header>

          {/* Post Content */}
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
            {post.content.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};

export default Blog1;
