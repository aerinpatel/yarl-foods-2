import React from 'react';
import { Link } from 'react-router-dom';

const Poster = ({ staticBanners = [] }) => {
    return (
        <section className="py-6 sm:py-8">
            <div className="container mx-auto ">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                    {staticBanners.map((banner, index) => {
                        const content = (
                            <img
                                src={banner.c_image}
                                alt={banner.title || `banner-${index}`}
                                className="w-full h-full sm:h-full object-cover cursor-pointer"
                            />
                        );

                        // Wrap in Link only if slug exists
                        return banner.slug ? (
                            <Link
                                key={index}
                                to={`/category/${banner.slug}`}
                                className="relative rounded-lg overflow-hidden shadow-sm group transition-all duration-300 ease-in-out hover:shadow-xl aspect-[2/1]"
                            >
                                {content}
                            </Link>
                        ) : (
                            <div
                                key={index}
                                className="relative rounded-lg overflow-hidden shadow-sm group transition-all duration-300 ease-in-out hover:shadow-xl aspect-[2/1]"
                            >
                                {content}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Poster;
