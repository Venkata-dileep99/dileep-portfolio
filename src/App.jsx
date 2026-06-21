import { useEffect, useState } from 'react'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Work from './components/Work'
import Services from './components/Services'
import About from './components/About'
import Header from './components/Header'
import Navbar from './components/Navbar'
import LenisScroll from './components/LenisScroll'
import DemoOne from './components/ui/demo'

export default function App() {
    const [loading, setLoading] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const hasLoaded = sessionStorage.getItem('hasLoaded');
        if (hasLoaded) {
            setLoading(false);
        } else {
            const fadeTimer = setTimeout(() => {
                setFadeOut(true);
            }, 4000);

            const removeTimer = setTimeout(() => {
                setLoading(false);
                sessionStorage.setItem('hasLoaded', 'true');
            }, 4500);

            return () => {
                clearTimeout(fadeTimer);
                clearTimeout(removeTimer);
            };
        }
    }, []);

    if (loading) {
        return (
            <div className={`fixed inset-0 z-[9999] transition-opacity duration-500 ease-out bg-white ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <DemoOne />
            </div>
        );
    }

    return (
        <>
            <LenisScroll />
            <Navbar />
            <Header />
            <About />
            <Services />
            <Work />
            <Contact />
            <Footer />
        </>
    )
}