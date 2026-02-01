'use client';

import { CheckCircle2, XCircle } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const features = [
    { name: 'Target', basic: 'Pemula', plus: 'Pemula Konsisten', complete: 'Overweight / Komitmen Tinggi' },
    { name: 'Frekuensi', basic: '4 Sesi / bln (1x/mgg)', plus: '8 Sesi / bln (2x/mgg)', complete: '12 Sesi / bln (3x/mgg)' },
    { name: 'Durasi', basic: '45–60 Menit', plus: '60 Menit', complete: '60 Menit' },
    { name: 'Tipe Latihan', basic: 'Full Body (Adaptasi)', plus: 'Full Body (Terstruktur)', complete: 'Full Body + Focus Area' },
    { name: 'Goal Utama', basic: 'Bangun Habit', plus: 'Fat Loss & Stamina', complete: 'Fat Loss, Postur, Strength' },
    { name: 'Nutrisi', basic: 'Estimasi Kalori Dasar', plus: 'Rekomendasi Makro', complete: 'Personal Meal Plan Harian' },
    { name: 'Monitoring', basic: 'Saat Sesi', plus: 'Evaluasi Mingguan', complete: 'Full Monitoring' },
    { name: 'Mode', basic: 'Online / Offline Gym', plus: 'Online / Offline / Home Visit*', complete: 'Online / Offline / Home Visit*' },
];

export default function PricingTable() {
    return (
        <section className="py-20 bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl mb-2">MindFit Starter Evolve</h2>
                        <p className="text-xl text-mindfit-primary font-medium mb-4">Program Private Class (1 on 1)</p>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Pilih tingkat intensitas yang sesuai dengan kebutuhan tubuh dan jadwal Anda.
                        </p>
                    </motion.div>
                </div>

                {/* Desktop View */}
                <div className="hidden lg:block overflow-hidden rounded-3xl border border-gray-200 shadow-xl">
                    <div className="grid grid-cols-4 bg-gray-50 text-sm font-semibold text-gray-900">
                        <div className="p-6 flex items-center">Fitur / Paket</div>
                        <div className="p-6 text-center text-lg text-mindfit-dark bg-white border-l border-gray-100">
                            1️⃣ STARTER BASIC
                            <div className="text-2xl font-bold text-mindfit-primary mt-2">Rp 450.000</div>
                        </div>
                        <div className="p-6 text-center text-lg text-white bg-mindfit-primary border-l border-mindfit-primary relative">
                            <div className="absolute top-0 left-0 w-full text-[10px] bg-mindfit-secondary text-white py-1 uppercase tracking-wider font-bold">
                                Most Popular
                            </div>
                            <div className="mt-4">
                                2️⃣ STARTER PLUS
                                <div className="text-3xl font-bold mt-2">Rp 850.000</div>
                            </div>
                        </div>
                        <div className="p-6 text-center text-lg text-white bg-mindfit-dark border-l border-gray-800">
                            3️⃣ STARTER COMPLETE
                            <div className="text-2xl font-bold text-emerald-400 mt-2">Rp 1.250.000</div>
                        </div>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {features.map((feature, idx) => (
                            <div key={idx} className="grid grid-cols-4 text-sm hover:bg-gray-50 transition-colors">
                                <div className="p-5 font-medium text-gray-900 flex items-center bg-white">{feature.name}</div>
                                <div className="p-5 text-center text-gray-600 border-l border-gray-100 flex items-center justify-center bg-white">{feature.basic}</div>
                                <div className="p-5 text-center text-gray-800 font-medium border-l border-gray-100 flex items-center justify-center bg-mindfit-primary/5">{feature.plus}</div>
                                <div className="p-5 text-center text-gray-600 border-l border-gray-100 flex items-center justify-center bg-white">{feature.complete}</div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Row */}
                    <div className="grid grid-cols-4 border-t border-gray-200">
                        <div className="p-6 bg-white"></div>
                        <div className="p-6 bg-white border-l border-gray-100">
                            <button className="w-full rounded-xl border border-mindfit-primary text-mindfit-primary py-3 font-bold hover:bg-mindfit-primary hover:text-white transition-all">Pilih Basic</button>
                        </div>
                        <div className="p-6 bg-mindfit-primary/5 border-l border-gray-100">
                            <button className="w-full rounded-xl bg-mindfit-primary text-white py-3 font-bold shadow-lg hover:shadow-mindfit-primary/30 hover:-translate-y-1 transition-all">Pilih Plus</button>
                        </div>
                        <div className="p-6 bg-white border-l border-gray-100">
                            <button className="w-full rounded-xl bg-mindfit-dark text-white py-3 font-bold hover:bg-slate-800 transition-all">Pilih Complete</button>
                        </div>
                    </div>
                </div>

                {/* Mobile View Cards */}
                <div className="lg:hidden flex flex-col gap-8">
                    {['Basic', 'Plus', 'Complete'].map((tier, idx) => {
                        const data = {
                            Basic: { price: 'Rp 450.000', color: 'bg-white', text: 'text-mindfit-dark', border: 'border-gray-200' },
                            Plus: { price: 'Rp 850.000', color: 'bg-white', text: 'text-mindfit-primary', border: 'border-mindfit-primary ring-4 ring-mindfit-primary/10' },
                            Complete: { price: 'Rp 1.250.000', color: 'bg-mindfit-dark', text: 'text-white', border: 'border-mindfit-dark' }
                        }[tier] as any;

                        return (
                            <div key={tier} className={clsx("rounded-3xl border p-6 shadow-xl", data.border, data.color)}>
                                <h3 className={clsx("text-lg font-bold mb-2", tier === 'Complete' ? 'text-white' : 'text-mindfit-dark')}>STARTER {tier.toUpperCase()}</h3>
                                <div className={clsx("text-3xl font-black mb-6", tier === 'Plus' ? 'text-mindfit-primary' : (tier === 'Complete' ? 'text-emerald-400' : 'text-mindfit-dark'))}>
                                    {data.price}
                                </div>

                                <div className="space-y-4">
                                    {features.map((f, i) => (
                                        <div key={i} className="flex justify-between items-start border-b border-white/10 pb-2 last:border-0">
                                            <span className={clsx("text-xs uppercase font-bold opacity-60", tier === 'Complete' ? 'text-gray-400' : 'text-gray-500')}>{f.name}</span>
                                            <span className={clsx("text-sm font-medium text-right max-w-[60%]", tier === 'Complete' ? 'text-white' : 'text-gray-900')}>
                                                {(f as any)[tier.toLowerCase()]}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-8 rounded-xl bg-mindfit-primary py-3 text-white font-bold">Pilih {tier}</button>
                            </div>
                        )
                    })}
                </div>

                <p className="mt-8 text-center text-sm text-gray-500 italic">
                    *Home Visit tersedia dengan biaya transportasi tambahan sesuai jarak.
                </p>
            </div>
        </section>
    );
}
