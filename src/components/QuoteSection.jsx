import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const QuoteSection = () => {
    useEffect(() => {
        gsap.fromTo(
            ".quote-content",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".quote-content",
                    start: "top 80%",
                }
            }
        );
    }, []);

    return (
        <section className="bg-gray-900 py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative">
                    <div className="quote-content relative mx-auto max-w-3xl text-center">
                        <blockquote className="mt-10">
                            <p className="text-xl font-medium text-white sm:text-2xl lg:text-3xl">
                                "Digital marketing isn't just about data and metrics – it's about creating meaningful connections that drive real business growth. The insights we've gained have transformed how we approach customer engagement."
                            </p>
                            <div className="mt-8">
                                <div className="flex items-center justify-center space-x-3">
                                    <img
                                        className="h-10 w-10 rounded-full"
                                        src="https://landinggo.com/assets/img/stock/testimonials/customer-40x40-3.webp"
                                        alt="Sarah Mitchell profile picture"
                                    />
                                    <div className="text-left">
                                        <div className="text-base font-medium text-white">Sarah Mitchell</div>
                                        <div className="text-sm text-gray-400">Marketing Director at TechForward</div>
                                    </div>
                                </div>
                            </div>
                        </blockquote>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuoteSection;
