import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { IMAGES } from '../config/images';

export default function Gallery() {
    const [openIndex, setOpenIndex] = useState(-1);

    const slides = IMAGES.gallery.map((src) => ({ src }));

    return (
        <section id="gallery" className="py-28 bg-[#111111] relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.03),transparent_70%)]" />

            <div className="max-w-7xl mx-auto px-6 relative">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-3"
                    >
                        Moments & Memories
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-[#F5F0E8] mb-4"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Gallery
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto"
                    />
                </div>

                {/* Masonry Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
                    {IMAGES.gallery.map((src, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.6, delay: i * 0.07, ease: 'easeOut' }}
                            className="break-inside-avoid group relative cursor-pointer rounded-xl overflow-hidden border border-transparent hover:border-[#C9A84C]/50 hover:shadow-[0_0_30px_rgba(201,168,76,0.2)] transition-all duration-500"
                            onClick={() => setOpenIndex(i)}
                        >
                            <img
                                src={src}
                                alt={`Luxury Cafe gallery photo ${i + 1}`}
                                loading="lazy"
                                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                            {/* Gold Overlay on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#C9A84C]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            {/* Expand Icon */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 backdrop-blur-sm border border-[#C9A84C]/60 flex items-center justify-center text-[#C9A84C] text-xl">
                                    ⊕
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mt-14"
                >
                    <p className="text-[#F5F0E8]/50 text-sm tracking-wide">
                        Click any image to view full screen
                    </p>
                </motion.div>
            </div>

            {/* Lightbox */}
            <Lightbox
                open={openIndex >= 0}
                close={() => setOpenIndex(-1)}
                index={openIndex}
                slides={slides}
                styles={{
                    container: { backgroundColor: 'rgba(0,0,0,0.96)' },
                }}
            />
        </section>
    );
}
