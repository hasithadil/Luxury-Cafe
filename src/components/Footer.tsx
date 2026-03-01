import { motion } from 'framer-motion';

const NAV_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
];

export default function Footer() {
    const handleNav = (href: string) => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/30 relative overflow-hidden">
            {/* Top gold border glow */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#C9A84C]/5 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col items-center gap-8"
                >
                    {/* Logo */}
                    <div className="flex flex-col items-center gap-1">
                        <span
                            className="text-[#C9A84C] text-3xl font-bold tracking-[0.3em]"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            LUXURY
                        </span>
                        <div className="flex items-center gap-3 w-full">
                            <div className="h-px flex-1 bg-[#C9A84C]/50" />
                            <span className="text-[#F5F0E8]/60 text-xs font-light tracking-[0.5em] uppercase">
                                Cafe
                            </span>
                            <div className="h-px flex-1 bg-[#C9A84C]/50" />
                        </div>
                        <p className="text-[#F5F0E8]/40 text-xs tracking-widest mt-1">
                            Udawalawa, Sri Lanka
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="w-16 h-px bg-[#C9A84C]/40" />

                    {/* Quick Links */}
                    <nav className="flex flex-wrap justify-center gap-6">
                        {NAV_LINKS.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => handleNav(link.href)}
                                className="text-[#F5F0E8]/50 hover:text-[#C9A84C] text-xs tracking-widest uppercase transition-colors duration-300"
                            >
                                {link.label}
                            </button>
                        ))}
                    </nav>

                    {/* Tagline */}
                    <p
                        className="text-[#F5F0E8]/30 text-sm italic text-center max-w-md"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        "Where every meal tells the story of Sri Lanka"
                    </p>

                    {/* Copyright */}
                    <p className="text-[#F5F0E8]/25 text-xs tracking-wide text-center">
                        © 2025 Luxury Cafe, Udawalawa, Sri Lanka. All Rights Reserved.
                    </p>
                </motion.div>
            </div>
        </footer>
    );
}
