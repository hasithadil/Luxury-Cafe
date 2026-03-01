import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '../config/images';

export default function Hero() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    const scrollToMenu = () => {
        document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" ref={ref} className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
            {/* Parallax Background */}
            <motion.div
                style={{ y: bgY }}
                className="absolute inset-0 w-full h-[120%] -top-[10%]"
            >
                <img
                    src={IMAGES.hero}
                    alt="Luxury Cafe Udawalawa"
                    className="w-full h-full object-cover"
                    loading="eager"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/80" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 text-center px-6 max-w-4xl mx-auto"
            >
                {/* Pre-headline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    className="flex items-center justify-center gap-3 mb-6"
                >
                    <div className="h-px w-12 bg-[#C9A84C]" />
                    <span className="text-[#C9A84C] text-xs font-light tracking-[0.4em] uppercase">
                        Est. in Udawalawa, Sri Lanka
                    </span>
                    <div className="h-px w-12 bg-[#C9A84C]" />
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
                    className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#F5F0E8] leading-tight mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    A Taste of
                    <span className="block text-[#C9A84C] italic mt-1">Sri Lanka</span>
                    <span className="block text-4xl md:text-5xl lg:text-6xl font-normal mt-1">
                        Crafted for the World
                    </span>
                </motion.h1>

                {/* Separator */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8, ease: 'easeInOut' }}
                    className="w-24 h-px bg-[#C9A84C] mx-auto my-6"
                />

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
                    className="text-[#F5F0E8]/80 text-lg md:text-xl font-light tracking-wide mb-10"
                >
                    Authentic Kottu, Noodles & More —{' '}
                    <span className="text-[#C9A84C]">Udawalawa, Sri Lanka</span>
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <button
                        onClick={scrollToMenu}
                        className="group relative px-8 py-4 bg-[#C9A84C] text-[#0A0A0A] font-semibold tracking-widest uppercase text-sm rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.5)] hover:scale-105"
                    >
                        <span className="relative z-10">Explore Our Menu</span>
                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 skew-x-12" />
                    </button>

                    <a
                        href="https://maps.app.goo.gl/EZiMuRkSrgR6vBJV7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group px-8 py-4 border border-[#C9A84C]/60 text-[#C9A84C] font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300 hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] hover:scale-105"
                    >
                        <span className="mr-2">📍</span>
                        Find Us on Maps
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[#C9A84C]/60 text-xs tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    className="w-5 h-8 border border-[#C9A84C]/40 rounded-full flex items-start justify-center pt-1.5"
                >
                    <div className="w-1 h-2 bg-[#C9A84C] rounded-full" />
                </motion.div>
            </motion.div>

            {/* Bottom Gold Divider */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
        </section>
    );
}
