import React from 'react';
import { useTranslation } from 'react-i18next';

const Services = () => {
    const { t } = useTranslation();
    const services = [
        { title: t('services.cards.c1Title'), desc: t('services.cards.c1Desc') },
        { title: t('services.cards.c2Title'), desc: t('services.cards.c2Desc') },
        { title: t('services.cards.c3Title'), desc: t('services.cards.c3Desc') },
    ];

    return (
        <section className="min-h-screen bg-[#0E1116] text-[#F2F2F2] py-20 px-6">
            <div className="container mx-auto max-w-7xl">
                <h3 className="text-4xl font-extrabold tracking-tight text-[#F2F2F2] mb-16 text-center">{t('services.title')}</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {services.map((service, index) => (
                        <div key={index} className="border border-white/10 p-10 hover:bg-white/5 transition-colors duration-500 group rounded-2xl">
                            <h4 className="text-2xl font-semibold tracking-tight mb-4 group-hover:text-[#C6A25A] transition-colors">{service.title}</h4>
                            <p className="text-[#B8BCC4] leading-relaxed">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
