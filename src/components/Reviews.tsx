import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { REVIEWS } from '../config/reviewsData';

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < rating ? 'text-[#C9A84C]' : 'text-[#C9A84C]/20'}>
                    ★
                </span>
            ))}
        </div>
    );
}

export default function Reviews() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

    const startAutoplay = () => {
        intervalRef.current = setInterval(() => {
            setDirection(1);
            setCurrent((prev) => (prev + 1) % REVIEWS.length);
        }, 5000);
    };

    useEffect(() => {
        startAutoplay();
        return () => clearInterval(intervalRef.current);
    }, []);

    const goTo = (index: number) => {
        clearInterval(intervalRef.current);
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
        startAutoplay();
    };

    const prev = () => {
        clearInterval(intervalRef.current);
        setDirection(-1);
        setCurrent((p) => (p - 1 + REVIEWS.length) % REVIEWS.length);
        startAutoplay();
    };

    const next = () => {
        clearInterval(intervalRef.current);
        setDirection(1);
        setCurrent((p) => (p + 1) % REVIEWS.length);
        startAutoplay();
    };

    const variants = {
        enter: (d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80 }),
        center: { opacity: 1, x: 0 },
        exit: (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80 }),
    };

    return (
        <section id="reviews" className="py-28 bg-[#0A0A0A] relative overflow-hidden">
            {/* Subtle background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.05),transparent_60%)]" />

            <div className="max-w-4xl mx-auto px-6 relative">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-3"
                    >
                        Guest Experiences
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-[#F5F0E8] mb-4"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        What Our Guests Say
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto"
                    />
                </div>

                {/* Carousel */}
                <div className="relative">
                    {/* Large quote mark */}
                    <div
                        className="absolute -top-8 left-8 text-8xl text-[#C9A84C]/10 leading-none select-none pointer-events-none"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        "
                    </div>

                    {/* Review Card */}
                    <div className="overflow-hidden">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={current}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                                className="bg-[#1A1A1A] border border-[#C9A84C]/20 rounded-2xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                            >
                                <StarRating rating={REVIEWS[current].rating} />

                                <blockquote
                                    className="mt-5 text-[#F5F0E8]/80 text-lg md:text-xl leading-relaxed italic"
                                    style={{ fontFamily: "'Playfair Display', serif" }}
                                >
                                    "{REVIEWS[current].text}"
                                </blockquote>

                                <div className="mt-8 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center text-xl">
                                        {REVIEWS[current].flag}
                                    </div>
                                    <div>
                                        <p className="text-[#F5F0E8] font-semibold">{REVIEWS[current].name}</p>
                                        <p className="text-[#C9A84C]/70 text-sm">
                                            {REVIEWS[current].country} · {REVIEWS[current].date}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Nav Buttons */}
                    <div className="flex items-center justify-between mt-8">
                        <button
                            onClick={prev}
                            className="w-11 h-11 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all duration-300"
                        >
                            ←
                        </button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {REVIEWS.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goTo(i)}
                                    className={`transition-all duration-300 rounded-full ${i === current
                                        ? 'w-6 h-2 bg-[#C9A84C]'
                                        : 'w-2 h-2 bg-[#C9A84C]/30 hover:bg-[#C9A84C]/60'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="w-11 h-11 rounded-full border border-[#C9A84C]/40 text-[#C9A84C] flex items-center justify-center hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all duration-300"
                        >
                            →
                        </button>
                    </div>
                </div>

                {/* Google Reviews CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mt-14"
                >
                    <p className="text-[#F5F0E8]/50 text-sm mb-5">
                        Join hundreds of happy guests who've dined with us
                    </p>
                    <a
                        href="https://share.google/M8jPNFQOjys32OUya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A1A] border border-[#C9A84C]/40 text-[#C9A84C] font-medium tracking-widest uppercase text-sm rounded-full hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] hover:shadow-[0_0_25px_rgba(201,168,76,0.25)] transition-all duration-300"
                    >
                        <span>⭐</span>
                        See All Google Reviews
                        <span className="text-[#F5F0E8]/40">→</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
