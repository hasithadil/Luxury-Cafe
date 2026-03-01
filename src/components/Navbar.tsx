import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? 'bg-[#0A0A0A]/90 backdrop-blur-md shadow-lg shadow-black/50 border-b border-[#C9A84C]/20'
                        : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={() => handleNavClick('#home')}
                        className="flex items-center gap-3 group"
                    >
                        <div className="flex flex-col items-start">
                            <span
                                className="text-[#C9A84C] text-2xl font-bold tracking-widest leading-none"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                                LUXURY
                            </span>
                            <div className="flex items-center gap-2 w-full">
                                <div className="h-px flex-1 bg-[#C9A84C]/60" />
                                <span className="text-[#F5F0E8] text-xs font-light tracking-[0.3em] uppercase">
                                    Cafe
                                </span>
                                <div className="h-px flex-1 bg-[#C9A84C]/60" />
                            </div>
                        </div>
                    </button>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNavClick(link.href)}
                                className="relative text-[#F5F0E8]/80 hover:text-[#C9A84C] text-sm font-medium tracking-widest uppercase transition-colors duration-300 group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
                            </button>
                        ))}
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden flex flex-col gap-1.5 p-2 group"
                        aria-label="Toggle menu"
                    >
                        <motion.span
                            animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                            className="block w-6 h-0.5 bg-[#C9A84C] transition-all origin-center"
                        />
                        <motion.span
                            animate={mobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                            className="block w-6 h-0.5 bg-[#C9A84C]"
                        />
                        <motion.span
                            animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                            className="block w-6 h-0.5 bg-[#C9A84C] transition-all origin-center"
                        />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0A0A0A] border-l border-[#C9A84C]/30 flex flex-col"
                        >
                            <div className="flex items-center justify-between px-6 py-5 border-b border-[#C9A84C]/20">
                                <span
                                    className="text-[#C9A84C] text-xl font-bold tracking-widest"
                                    style={{ fontFamily: "'Playfair Display', serif" }}
                                >
                                    LUXURY CAFE
                                </span>
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="text-[#F5F0E8] hover:text-[#C9A84C] text-2xl transition-colors"
                                >
                                    ✕
                                </button>
                            </div>
                            <div className="flex flex-col gap-1 p-6">
                                {NAV_LINKS.map((link, i) => (
                                    <motion.button
                                        key={link.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.07 }}
                                        onClick={() => handleNavClick(link.href)}
                                        className="text-left px-4 py-3 text-[#F5F0E8]/80 hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-lg transition-all duration-200 text-sm tracking-widest uppercase font-medium border border-transparent hover:border-[#C9A84C]/30"
                                    >
                                        {link.label}
                                    </motion.button>
                                ))}
                            </div>
                            <div className="mt-auto p-6 border-t border-[#C9A84C]/20">
                                <p className="text-[#C9A84C]/60 text-xs tracking-widest text-center uppercase">
                                    Udawalawa, Sri Lanka
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
