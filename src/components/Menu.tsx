import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from '../config/menuData';

function SectionHeader({ title }: { title: string }) {
    return (
        <div className="text-center mb-16">
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase mb-3"
            >
                Crafted with Passion
            </motion.p>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-5xl md:text-6xl font-bold text-[#F5F0E8] mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                {title}
            </motion.h2>
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto"
            />
        </div>
    );
}

export default function Menu() {
    const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

    const filtered = activeCategory === 'All'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === activeCategory);

    return (
        <section id="menu" className="py-28 bg-[#0A0A0A] relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.04),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,168,76,0.04),transparent_50%)]" />

            <div className="max-w-7xl mx-auto px-6 relative">
                <SectionHeader title="Our Menu" />

                {/* Category Filter Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-wrap justify-center gap-3 mb-14"
                >
                    {MENU_CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium tracking-widest uppercase transition-all duration-300 border ${activeCategory === cat
                                    ? 'bg-[#C9A84C] text-[#0A0A0A] border-[#C9A84C] shadow-[0_0_20px_rgba(201,168,76,0.4)]'
                                    : 'bg-transparent text-[#F5F0E8]/60 border-[#C9A84C]/30 hover:border-[#C9A84C]/70 hover:text-[#C9A84C]'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Menu Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
                    >
                        {filtered.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
                                className="group relative bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#C9A84C]/10 hover:border-[#C9A84C]/50 hover:shadow-[0_8px_40px_rgba(201,168,76,0.15)] transition-all duration-500"
                            >
                                {/* Image */}
                                <div className="relative h-52 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />
                                    {item.featured && (
                                        <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#C9A84C] text-[#0A0A0A] text-xs font-bold tracking-widest uppercase rounded-full">
                                            Chef's Pick
                                        </div>
                                    )}
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <span className="text-[#C9A84C]/80 text-xs tracking-[0.3em] uppercase">
                                            {item.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3
                                        className="text-[#F5F0E8] text-xl font-semibold mb-2"
                                        style={{ fontFamily: "'Playfair Display', serif" }}
                                    >
                                        {item.name}
                                    </h3>
                                    <p className="text-[#F5F0E8]/55 text-sm leading-relaxed mb-5">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-[#C9A84C] font-bold text-lg">
                                                LKR {item.priceLKR.toLocaleString()}
                                            </span>
                                            <span className="text-[#F5F0E8]/40 text-sm ml-2">
                                                / {item.priceUSD}
                                            </span>
                                        </div>
                                        <button className="px-4 py-2 border border-[#C9A84C]/50 text-[#C9A84C] text-xs font-medium tracking-widest uppercase rounded-full hover:bg-[#C9A84C] hover:text-[#0A0A0A] transition-all duration-300 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)]">
                                            Order
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
