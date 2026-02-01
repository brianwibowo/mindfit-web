'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    items: FAQItem[];
    title?: string;
    subtitle?: string;
    className?: string;
}

export default function FAQSection({
    items,
    title = "Pertanyaan Umum",
    subtitle = "Hal yang sering ditanyakan oleh calon member baru.",
    className = "bg-white"
}: FAQSectionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={`py-24 ${className}`}>
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-mindfit-primary text-sm font-bold mb-6">
                        <HelpCircle className="h-4 w-4" />
                        FAQ
                    </div>
                    <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl">{title}</h2>
                    <p className="text-gray-500 mt-4">{subtitle}</p>
                </div>

                <div className="space-y-4">
                    {items.map((faq, idx) => (
                        <div
                            key={idx}
                            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === idx ? 'border-mindfit-primary bg-indigo-50/30' : 'border-gray-200 hover:border-indigo-100 bg-white'}`}
                        >
                            <button
                                onClick={() => toggleFAQ(idx)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className={`font-bold text-lg ${openIndex === idx ? 'text-mindfit-primary' : 'text-mindfit-dark'}`}>
                                    {faq.question}
                                </span>
                                <span className={`p-2 rounded-full transition-colors ${openIndex === idx ? 'bg-mindfit-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                                    {openIndex === idx ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {openIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed border-t border-transparent">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
