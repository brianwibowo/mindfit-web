'use client';

import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Raka Adhitama",
        role: "Software Engineer",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Raka",
        text: "Sebagai pekerja kantoran yang duduk 8 jam sehari, backpain adalah musuh utamaku. Gabung MindFit bukan cuma bikin kurus, tapi posturku bener-bener membaik. Coach-nya paham banget soal biomechanics!",
        result: "Turun 8kg & Bebas Backpain"
    },
    {
        name: "Jessica Tan",
        role: "Ibu Rumah Tangga",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica",
        text: "Awalnya takut ikut gym karena intimidasi cowok-cowok berotot. Tapi di MindFit suasananya inklusif banget. Program 'Women Strength' bikin aku lebih percaya diri angkat beban. Highly recommended!",
        result: "Body Fat turun 12%"
    },
    {
        name: "Budi Santoso",
        role: "Marathon Runner",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
        text: "Saya butuh program strength training untuk support hobi lari saya. Performance Coach di sini mendesain program yang spesifik untuk lari, bukan sekadar bodybuilding. Pace lari saya meningkat drastis.",
        result: "Pace 5:00/km (PB Baru)"
    }
];

export default function TestimonialSection() {
    return (
        <section className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl">Real Stories, Real Results</h2>
                    <p className="text-gray-500 mt-4">Mereka yang telah membuktikan metode Science-Based kami.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative flex flex-col hover:-translate-y-2 transition-transform duration-300">
                            <Quote className="absolute top-8 right-8 h-8 w-8 text-mindfit-primary/10" />

                            <div className="flex items-center gap-4 mb-6">
                                <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-mindfit-primary/20">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-mindfit-dark">{item.name}</h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider">{item.role}</p>
                                </div>
                            </div>

                            <div className="flex gap-1 mb-4 text-amber-400">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-6 italic text-sm flex-1">
                                "{item.text}"
                            </p>

                            <div className="pt-4 border-t border-gray-100">
                                <p className="text-xs font-bold text-mindfit-primary uppercase tracking-wide">
                                    Result: {item.result}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
