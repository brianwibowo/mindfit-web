'use client';

import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection() {
    return (
        <section className="py-16 px-6 lg:px-8 bg-white">
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-3xl h-[400px] flex items-center justify-center text-center shadow-2xl group">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <Image
                            src="/cta_gym_background_1769939602403.png"
                            alt="MindFit Gym Background"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Teal/Green Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/90 via-mindfit-primary/80 to-emerald-800/80 mix-blend-multiply" />
                        <div className="absolute inset-0 bg-black/20" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 max-w-2xl px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-bold mb-6">
                                <Sparkles className="h-4 w-4 text-emerald-300" />
                                <span>Limited Time Offer</span>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
                                Klaim Membership <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
                                    Gratis Sekarang!
                                </span>
                            </h2>

                            <p className="text-lg text-emerald-50 mb-8 max-w-lg mx-auto leading-relaxed">
                                Mulailah perjalanan kebugaran Anda tanpa risiko. Dapatkan akses penuh ke fasilitas premium kami selama 1 hari.
                            </p>

                            <a
                                href="https://app.mindfit.id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-mindfit-secondary px-8 py-4 text-base font-bold text-white shadow-lg shadow-mindfit-secondary/30 transition-all hover:bg-mindfit-secondary/90 hover:scale-105 active:scale-95"
                            >
                                Klaim Disini
                                <ArrowRight className="h-5 w-5" />
                            </a>
                        </motion.div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-400/30 blur-3xl" />
                    <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-mindfit-secondary/30 blur-3xl" />
                </div>
            </div>
        </section>
    );
}
