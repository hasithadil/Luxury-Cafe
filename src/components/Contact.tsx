import { motion } from 'framer-motion';

const MAPS_URL = 'https://maps.app.goo.gl/EZiMuRkSrgR6vBJV7';
// Google Maps Embed — derived from the share link for Udawalawa area
const MAPS_EMBED =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63482.68!2d80.8833!3d6.4433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3dcc5b8c1a3a1%3A0x5e3fc7bdc25c7b1f!2sUdawalawe%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk';

interface InfoItemProps {
    icon: string;
    label: string;
    value: string;
}

function InfoItem({ icon, label, value }: InfoItemProps) {
    return (
        <div className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-[#C9A84C]/20 transition-colors duration-300">
                {icon}
            </div>
            <div>
                <p className="text-[#C9A84C]/70 text-xs tracking-widest uppercase mb-0.5">{label}</p>
                <p className="text-[#F5F0E8]/80 text-sm leading-relaxed">{value}</p>
            </div>
        </div>
    );
}

export default function Contact() {
    return (
        <section id="contact" className="py-28 bg-[#111111] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(201,168,76,0.04),transparent_50%)]" />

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
                        Visit Us
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-6xl font-bold text-[#F5F0E8] mb-4"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Find Us
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent mx-auto"
                    />
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                    >
                        <h3
                            className="text-2xl font-semibold text-[#F5F0E8] mb-8"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            Come Experience{' '}
                            <span className="text-[#C9A84C] italic">Luxury Cafe</span>
                        </h3>

                        <div className="flex flex-col gap-6 mb-10">
                            <InfoItem
                                icon="📍"
                                label="Address"
                                value="Luxury Cafe, Udawalawa, Southern Province, Sri Lanka"
                            />
                            <InfoItem
                                icon="🕐"
                                label="Opening Hours"
                                value="7:00 AM – 10:00 PM, Daily"
                            />
                            <InfoItem
                                icon="📞"
                                label="Phone"
                                value="+94 XX XXX XXXX"
                            />
                            <InfoItem
                                icon="✉️"
                                label="Email"
                                value="hello@luxurycafe.lk"
                            />
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-11 h-11 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all duration-300 text-lg"
                                aria-label="Facebook"
                            >
                                f
                            </a>
                            <a
                                href="#"
                                className="w-11 h-11 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/10 hover:border-[#C9A84C] transition-all duration-300 text-lg"
                                aria-label="Instagram"
                            >
                                ◑
                            </a>
                        </div>

                        {/* Decorative text */}
                        <div className="mt-10 p-6 bg-[#1A1A1A] rounded-xl border border-[#C9A84C]/10">
                            <p
                                className="text-[#F5F0E8]/60 text-sm italic leading-relaxed"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                                "We're located in the heart of Udawalawa — just minutes from the famous
                                Udawalawa National Park. Perfect for a post-safari feast!"
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="flex flex-col gap-5"
                    >
                        <div className="relative rounded-2xl overflow-hidden border-2 border-[#C9A84C]/30 shadow-[0_0_40px_rgba(201,168,76,0.1)]">
                            <iframe
                                title="Luxury Cafe Location"
                                src={MAPS_EMBED}
                                width="100%"
                                height="400"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="block"
                            />
                            <div className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-[#C9A84C]/20" />
                        </div>

                        <a
                            href={MAPS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-center gap-3 w-full py-4 bg-[#C9A84C] text-[#0A0A0A] font-semibold tracking-widest uppercase text-sm rounded-xl hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
                        >
                            <span className="relative z-10">📍 Get Directions</span>
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 skew-x-12" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
