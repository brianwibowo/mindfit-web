'use client';

import { Clock, Calendar } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const schedules = [
    {
        pattern: 'Pola Senin & Kamis',
        note: 'Jeda Istirahat Ideal',
        slots: [
            { code: 'SK-1', time: '06:00 - 07:00', category: 'Morning Rush', suitable: 'Karyawan masuk jam 8/9' },
            { code: 'SK-2', time: '18:30 - 19:30', category: 'After Office 1', suitable: 'Pulang tenggo, langsung latihan' },
            { code: 'SK-3', time: '19:45 - 20:45', category: 'After Office 2', suitable: 'Karyawan lembur / butuh perjalanan' },
        ]
    },
    {
        pattern: 'Pola Selasa & Jumat',
        note: 'Start Week Santai',
        slots: [
            { code: 'SJ-1', time: '06:30 - 07:30', category: 'Morning Burn', suitable: 'Ibu antar anak sekolah / Freelancer' },
            { code: 'SJ-2', time: '17:00 - 18:00', category: 'Early Evening', suitable: 'Mahasiswa / Shift Sore' },
            { code: 'SJ-3', time: '19:00 - 20:00', category: 'Prime Time', suitable: 'Slot paling ramai (Pekerja Kantoran)' },
        ]
    },
    {
        pattern: 'Pola Rabu & Sabtu',
        note: 'Midweek & Weekend',
        slots: [
            { code: 'RS-1', time: 'Rabu 18:30', category: 'Hump Day', suitable: 'Melepas stres tengah minggu' },
            { code: 'RS-2', time: 'Sabtu 07:00', category: 'Weekend Warrior', suitable: 'Latihan panjang & santai hari libur' },
            { code: 'RS-3', time: 'Sabtu 08:15', category: 'Morning Vibes', suitable: 'Opsi bagi yang bangun siang dikit' },
        ]
    }
];

export default function ScheduleSection() {
    return (
        <section className="py-20 bg-gray-50">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl mb-4">Opsi Jadwal Group Training</h2>
                    <p className="text-lg text-gray-600">Pilih slot waktu yang paling pas dengan ritme produktivitasmu.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {schedules.map((schedule, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100"
                        >
                            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                                <div className="p-3 rounded-xl bg-mindfit-primary/10 text-mindfit-primary">
                                    <Calendar className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-mindfit-dark text-lg">{schedule.pattern}</h3>
                                    <p className="text-sm text-gray-500">{schedule.note}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {schedule.slots.map((slot, sIdx) => (
                                    <div key={sIdx} className="p-4 rounded-xl bg-gray-50 hover:bg-mindfit-primary/5 transition-colors group">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold bg-white border border-gray-200 px-2 py-0.5 rounded text-gray-500 group-hover:border-mindfit-primary group-hover:text-mindfit-primary transition-colors">
                                                    {slot.code}
                                                </span>
                                                <span className="text-sm font-bold text-mindfit-dark">{slot.category}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs font-semibold text-mindfit-primary">
                                                <Clock className="h-3 w-3" />
                                                {slot.time}
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                            {slot.suitable}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 p-6 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-sm flex gap-4 max-w-3xl mx-auto">
                    <div className="shrink-0 pt-1">💡</div>
                    <p>
                        <strong>Tips Memilih Jadwal:</strong> Konsistensi adalah kunci. Pilihlah jadwal yang "paling tidak mungkin batal"
                        karena urusan pekerjaan atau keluarga. Jika Anda sering lembur mendadak, slot pagi (Morning Rush) biasanya lebih aman (cancelation rate &lt; 5%).
                    </p>
                </div>
            </div>
        </section>
    );
}
