import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HomeSection from './components/HomeSection';
import HomeBanner from './components/HomeBanner';
import Features from './components/Features';
import FeaturesBanner from './components/FeaturesBanner';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import OurApproach from './components/OurApproach';
import ManagementSection from './components/ManagementSection';
import ManagementBanner from './components/ManagementBanner';
import SolutionsSection from './components/SolutionsSection';
import SolutionsPage from './components/SolutionsPage';

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        // Native scroll position
        window.scrollTo(0, 0);

        // If Lenis is active, also reset its internal scroll state.
        const lenis = window.__lenis;
        if (lenis && typeof lenis.scrollTo === 'function') {
            lenis.scrollTo(0, { immediate: true });
        }
    }, [pathname]);

    return null;
}

function Home() {
    return (
        <>
            <Header />
            <HeroSection />
            <HomeSection />
            <HomeBanner />
            <Features />
            <FeaturesBanner />
            <ManagementSection />
            <ManagementBanner />
            <SolutionsSection />
            {/* <QuoteSection /> */}
            {/* <Customers /> */}
            <Footer />
        </>
    );
}

function App() {
    const location = useLocation();
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Expose for other components (e.g. scroll-to-top) to keep behavior consistent.
        window.__lenis = lenis;

        return () => {
            if (window.__lenis === lenis) {
                delete window.__lenis;
            }
            lenis.destroy();
        };
    }, []);

    // Refresh Lenis on route change so it doesn't retain previous page's scroll state.
    useEffect(() => {
        const lenis = window.__lenis;
        if (lenis && typeof lenis.resize === 'function') {
            lenis.resize();
        }
    }, [location.pathname]);

    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/approach" element={<OurApproach />} />
                <Route path="/solutions" element={<SolutionsPage />} />
            </Routes>
        </>
    );
}

function AppWithRouter() {
    return (
        <Router>
            <App />
        </Router>
    );
}

export default AppWithRouter;
