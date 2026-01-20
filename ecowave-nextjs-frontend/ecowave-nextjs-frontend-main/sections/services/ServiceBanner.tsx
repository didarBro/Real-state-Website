import React from 'react';
import Link from 'next/link';

interface ServiceBannerProps {
    title?: string;
    description?: string;
    backgroundImage?: string;
}

const ServiceBanner = ({ 
    title = "Ready to Transform Your Space?",
    description = "We work together to create an interior that reflects your style and enhances your everyday life.",
    backgroundImage = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2000"
}: ServiceBannerProps) => {
    return (
        <div className="py-16 md:py-20 lg:py-24 bg-[#F5F5F5]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div 
                    className="relative overflow-hidden mx-auto w-full max-w-[1170px] h-[350px] sm:h-[400px] md:h-[420px] lg:h-[452px] rounded-2xl lg:rounded-[16px]"
                >
                    {/* Background Image with Overlay */}
                    <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{
                            backgroundImage: `url('${backgroundImage}')`,
                        }}
                    >
                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-black/60"></div>
                    </div>

                    {/* Content */}
                    <div 
                        className="relative h-full flex flex-col items-center justify-center text-center px-6 sm:px-12 md:px-16 lg:px-24 xl:px-[295px] py-12 sm:py-16 md:py-20 lg:py-[100px]"
                    >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                            {title}
                        </h2>
                        <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-7 md:mb-8 lg:mb-10 max-w-2xl">
                            {description}
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-10 w-full sm:w-auto">
                            <Link href="/contact" className="w-full sm:w-auto">
                                <button 
                                    className="bg-[#3DB246] hover:bg-[#2d9636] text-white font-semibold rounded-lg transition-colors duration-300 w-full sm:w-[160px] md:w-[170px] lg:w-[180px] h-[50px] sm:h-[52px] md:h-[54px] lg:h-[56px] text-sm sm:text-base"
                                >
                                    Contact Us
                                </button>
                            </Link>
                            <Link href="/portfolio" className="w-full sm:w-auto">
                                <button 
                                    className="bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-300 w-full sm:w-[160px] md:w-[170px] lg:w-[180px] h-[50px] sm:h-[52px] md:h-[54px] lg:h-[56px] text-sm sm:text-base"
                                >
                                    View Our Portfolio
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceBanner;




