'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, HeartPulse } from 'lucide-react';
import Link from 'next/link';

const slides = [
    {
        id: 1,
        image: '/hero_fitness_1769937807037.png',
        title: 'Personal Training yang Terarah & Berbasis Ilmiah',
        subtitle: 'Capai target kebugaran Anda dengan data, bukan tebakan. Program yang dipersonalisasi khusus untuk tubuh Anda.',
        cta: 'Mulai Konsultasi Gratis',
        stats: {
            label: 'Heart Rate Zone',
            value: 'Fat Burn Optimal',
            icon: HeartPulse
        }
    },
    {
        id: 2,
        image: '/slider_gym_wide_1769938390826.png',
        title: 'Fasilitas Premium Standar Internasional',
        subtitle: 'Berlatih di lingkungan yang nyaman, higienis, dan dilengkapi peralatan modern untuk performa maksimal.',
        cta: 'Lihat Fasilitas',
        stats: null
    },
    {
        id: 3,
        image: '/slider_nutrition_consult_1769938406369.png',
        title: 'Nutrisi Terukur untuk Hasil Nyata',
        subtitle: 'Bukan sekadar diet ketat, tapi pola makan seimbang yang dirancang oleh ahli nutrisi kami.',
        cta: 'Konsultasi Nutrisi',
        stats: null
    }
];

export default function HeroSlider() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-mindfit-dark pt-20">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={slides[current].image}
                        alt="Hero Background"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-mindfit-dark/90 via-mindfit-dark/60 to-transparent" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 flex h-full items-center px-6 lg:px-12">
                <div className="mx-auto max-w-7xl w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="max-w-2xl"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mindfit-primary/20 backdrop-blur-md w-fit mb-6 border border-mindfit-primary/30">
                                <Sparkles className="h-4 w-4 text-mindfit-primary" />
                                <span className="text-mindfit-primary text-xs font-bold uppercase tracking-wide">MindFit Performance</span>
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6">
                                {slides[current].title}
                            </h1>

                            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
                                {slides[current].subtitle}
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/register"
                                    className="flex items-center justify-center rounded-xl bg-mindfit-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-mindfit-primary/30 transition-all hover:bg-mindfit-primary/90 hover:scale-105 active:scale-95"
                                >
                                    {slides[current].cta}
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-6 lg:left-12 flex gap-2 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${index === current ? 'w-8 bg-mindfit-primary' : 'w-2 bg-white/30 hover:bg-white/50'
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}
