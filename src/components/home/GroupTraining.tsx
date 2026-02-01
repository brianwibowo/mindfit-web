'use client';

import { Users, Check, Gift } from 'lucide-react';
import Image from 'next/image';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const groups = [
    {
        size: 2,
        title: 'Group 2 Orang',
        image: '/group_training_2_1769937822837.png',
        packages: [
            { sessions: 4, duration: '1 Bulan', pricePerPerson: '350.000', total: '700.000', bonus: [] },
            { sessions: 8, duration: '1 Bulan', pricePerPerson: '650.000', total: '1.300.000', bonus: ['Evaluasi Mingguan'] },
            { sessions: 10, duration: '6 Minggu', pricePerPerson: '750.000', total: '1.500.000', bonus: ['Evaluasi Mingguan', 'Free 1x Body Assessment'] },
        ]
    },
    {
        size: 4,
        title: 'Group 4 Orang',
        image: '/group_training_4_1769937839943.png',
        packages: [
            { sessions: 4, duration: '1 Bulan', pricePerPerson: '250.000', total: '1.000.000', bonus: [] },
            { sessions: 8, duration: '1 Bulan', pricePerPerson: '450.000', total: '1.800.000', bonus: ['Grup WA Monitoring'] },
            { sessions: 10, duration: '6 Minggu', pricePerPerson: '525.000', total: '2.100.000', bonus: ['Harga Termurah/Sesi', 'Evaluasi Mingguan', 'Free 1x Body Assessment'] },
        ]
    },
    {
        size: 6,
        title: 'Group 6 Orang',
        image: '/group_training_6_1769938424385.png',
        packages: [
            { sessions: 4, duration: '1 Bulan', pricePerPerson: '200.000', total: '1.200.000', bonus: [] },
            { sessions: 8, duration: '1 Bulan', pricePerPerson: '350.000', total: '2.100.000', bonus: ['Grup WA Support'] },
            { sessions: 10, duration: '6 Minggu', pricePerPerson: '400.000', total: '2.400.000', bonus: ['Prioritas Slot Booking', 'Voucher Diskon Perpanjangan', 'Evaluasi Mingguan', 'Free 1x Body Assessment'] },
        ]
    }
];

export default function GroupTraining() {
    return (
        <section className="py-20 bg-mindfit-dark text-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold sm:text-4xl mb-4">MindFit Group Training</h2>
                    <p className="text-lg text-gray-300">Latihan lebih hemat, seru, dan termotivasi bersama komunitas.</p>
                </div>

                <div className="flex flex-col gap-12">
                    {groups.map((group, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-white/5 rounded-3xl overflow-hidden border border-white/10"
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-3">
                                {/* Image Side */}
                                <div className="relative h-64 lg:h-auto">
                                    <Image
                                        src={group.image}
                                        alt={group.title}
                                        fill
                                        className="object-cover opacity-80"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:bg-gradient-to-r" />
                                    <div className="absolute bottom-6 left-6">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mindfit-primary/20 backdrop-blur-md border border-mindfit-primary/30 mb-2">
                                            <Users className="h-4 w-4 text-mindfit-primary" />
                                            <span className="text-xs font-bold text-mindfit-primary uppercase">Best Community</span>
                                        </div>
                                        <h3 className="text-2xl font-bold">{group.title}</h3>
                                    </div>
                                </div>

                                {/* Table Side */}
                                <div className="col-span-2 p-6 lg:p-8">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="text-gray-400 text-xs uppercase tracking-wider border-b border-white/10">
                                                    <th className="pb-4 font-medium">Paket</th>
                                                    <th className="pb-4 font-medium">Aktif</th>
                                                    <th className="pb-4 font-medium">Per Orang</th>
                                                    <th className="pb-4 font-medium">Total</th>
                                                    <th className="pb-4 font-medium">Bonus</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-white/5">
                                                {group.packages.map((pkg, i) => (
                                                    <tr key={i} className="group hover:bg-white/5 transition-colors">
                                                        <td className="py-4 font-bold text-mindfit-primary">{pkg.sessions} Sesi</td>
                                                        <td className="py-4 text-sm text-gray-300">{pkg.duration}</td>
                                                        <td className="py-4 font-medium">Rp {pkg.pricePerPerson}</td>
                                                        <td className="py-4 text-sm text-gray-300">Rp {pkg.total}</td>
                                                        <td className="py-4">
                                                            {pkg.bonus.length > 0 ? (
                                                                <div className="flex flex-col gap-1">
                                                                    {pkg.bonus.map((b, bi) => (
                                                                        <span key={bi} className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                                                                            <Gift className="h-3 w-3" /> {b}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <span className="text-gray-600 text-xs">-</span>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
