"use client";

import React from 'react';

const ContactInfo = () => {
    return (
        <section className="py-12 sm:py-16 md:py-20 bg-[#1A1A1A]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Why Choose Ecowave?
                    </h2>
                    <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto">
                        We bring creativity, expertise, and dedication to every project we undertake.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {/* Feature 1 */}
                    <div className="bg-[#262626] p-6 rounded-lg text-center hover:bg-[#2a2a2a] transition-colors duration-300">
                        <div className="w-16 h-16 bg-[#3DB246] rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Quality Work</h3>
                        <p className="text-[#999999] text-sm">
                            We deliver high-quality designs that exceed expectations.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-[#262626] p-6 rounded-lg text-center hover:bg-[#2a2a2a] transition-colors duration-300">
                        <div className="w-16 h-16 bg-[#3DB246] rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">On-Time Delivery</h3>
                        <p className="text-[#999999] text-sm">
                            We respect deadlines and deliver projects on schedule.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-[#262626] p-6 rounded-lg text-center hover:bg-[#2a2a2a] transition-colors duration-300">
                        <div className="w-16 h-16 bg-[#3DB246] rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Expert Team</h3>
                        <p className="text-[#999999] text-sm">
                            Our team consists of experienced professionals.
                        </p>
                    </div>

                    {/* Feature 4 */}
                    <div className="bg-[#262626] p-6 rounded-lg text-center hover:bg-[#2a2a2a] transition-colors duration-300">
                        <div className="w-16 h-16 bg-[#3DB246] rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Client Satisfaction</h3>
                        <p className="text-[#999999] text-sm">
                            Your satisfaction is our top priority and goal.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactInfo;

