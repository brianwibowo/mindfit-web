'use client';

import { Activity, Brain, Salad, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StorySection() {
    return (
        <section id="method" className="py-24 bg-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mindfit-secondary/10 text-mindfit-secondary text-sm font-bold mb-6"
                        >
                            <Brain className="h-4 w-4" />
                            The MindFit Philosophy
                        </motion.div>
                        <h2 className="text-4xl font-bold text-mindfit-dark mb-6 leading-tight">
                            Lebih dari Sekadar <span className="text-mindfit-primary">Keringat.</span> <br />
                            Ini Tentang <span className="text-mindfit-secondary">Data & Sustainabilitas.</span>
                        </h2>
                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p>
                                Banyak orang berhenti gym setelah 3 bulan karena dua alasan: <strong>Cedera</strong> atau <strong>Bosan</strong>.
                                Di MindFit, kami menghapus kedua risiko tersebut dengan pendekatan <em>Sports Science</em>.
                            </p>
                            <p>
                                Kami tidak menebak beban angkatan Anda. Kami menghitungnya berdasarkan persentase <em>1RM (One Rep Max)</em> dan kondisi harian Anda.
                                Nutrisi Anda tidak "dilarang makan nasi", tapi dihitung makronya sesuai aktivitas.
                            </p>
                            <p className="font-medium text-mindfit-dark">
                                Hasilnya? Tubuh yang lebih atletis, bebas nyeri, dan energi yang stabil sepanjang hari kerja.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        {[
                            { icon: Activity, title: 'Biomechanics', desc: 'Teknik gerak aman & efisien' },
                            { icon: Salad, title: 'Nutrition', desc: 'Fueling, bukan starving' },
                            { icon: Brain, title: 'Mindset', desc: 'Membangun habit permanen' },
                            { icon: Trophy, title: 'Performance', desc: 'Output maksimal saat kerja' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all group"
                            >
                                <div className="h-12 w-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-mindfit-primary">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-mindfit-dark mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-500">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
