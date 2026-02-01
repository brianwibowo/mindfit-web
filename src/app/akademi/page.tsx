import Image from 'next/image';
import Link from 'next/link';
import { Trophy, Activity, Users, ClipboardCheck, Dumbbell, Stethoscope, ChevronRight, Zap } from 'lucide-react';
import CTASection from '@/components/common/CTASection';
import PageTransition from '@/components/common/PageTransition';
import FAQSection from '@/components/home/FAQSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'MindFit Academy | High Performance Training',
    description: 'Program pelatihan fisik dan nutrisi tingkat lanjut untuk atlet, tim olahraga, dan institusi.',
};

const academyFAQs = [
    {
        question: "Apakah program ini hanya untuk atlet profesional?",
        answer: "Tidak. Meski metodologi kami berbasis High Performance, kami juga menangani tim amatir, sekolah (student athlete), dan komunitas yang ingin meningkatkan prestasi secara serius."
    },
    {
        question: "Apakah pelatih klub kami akan diganti?",
        answer: "Tidak. Kami datang sebagai 'Partner', bukan pengganti. Kami bekerja sama dengan pelatih teknik/taktik klub Anda untuk menyuplai data fisik dan nutrisi agar strategi pelatih berjalan lebih efektif."
    },
    {
        question: "Apakah bisa kontrak jangka pendek (per event)?",
        answer: "Bisa, namun untuk hasil adaptasi fisik yang nyata, kami menyarankan minimal durasi program 3-6 bulan (1 siklus makro). Program jangka pendek biasanya hanya bersifat 'tapering' atau maintenance."
    },
    {
        question: "Bagaimana jika lokasi latihan kami jauh?",
        answer: "Kami melayani area Jabodetabek untuk kunjungan fisik. Untuk luar kota, kami menyediakan layanan Hybrid (Kunjungan berkala + Remote Monitoring)."
    }
];

export default function AcademyPage() {
    return (
        <PageTransition>
            {/* Hero Section */}
            <section className="relative w-full h-screen min-h-[600px] flex items-center pt-20">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/academy_hero_team_1769940189550.png"
                        alt="Elite Sports Training"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-neutral-900/90 mix-blend-multiply" />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mindfit-secondary/20 backdrop-blur-md border border-mindfit-secondary/30 mb-6 w-fit">
                        <Trophy className="h-4 w-4 text-mindfit-secondary" />
                        <span className="text-mindfit-secondary text-xs font-bold uppercase tracking-wide">Elite Performance Systems</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black text-white leading-[0.9] mb-8 tracking-tight">
                        MINDFIT <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-mindfit-secondary to-purple-400">
                            ACADEMY
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl leading-relaxed mb-10">
                        Membangun atlet juara dengan integrasi Sports Science. Solusi komprehensif untuk fisik, nutrisi, dan pemulihan performa tinggi.
                    </p>
                    <div className="flex gap-4">
                        <a href="#packages" className="px-8 py-4 rounded-xl bg-mindfit-secondary text-white font-bold hover:bg-mindfit-secondary/90 transition-all flex items-center gap-2 hover:translate-x-1">
                            Lihat Program Tim <ChevronRight className="h-5 w-5" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Team Packages Section */}
            <section id="packages" className="py-24 bg-neutral-50">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl mb-4">Team Performance Packages</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Investasi strategis untuk performa tim Anda. Dirancang untuk 6 atlet per paket.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* Package 1: Stable */}
                        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col">
                            <div className="relative h-64 w-full">
                                <Image src="/academy_stable_maintenance_1769940239211.png" alt="Stable Performance" fill className="object-cover" />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-gray-900 uppercase tracking-widest">
                                    Maintenance
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-mindfit-dark">Stable Performance</h3>
                                        <p className="text-sm text-gray-500">Maintenance & Health Periodization</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-mindfit-primary">Rp 4.5jt</div>
                                        <div className="text-xs text-gray-400">/Bulan (6 Atlet)</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                                    <div>
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-mindfit-dark mb-4 border-b pb-2">
                                            <Dumbbell className="h-4 w-4 text-mindfit-primary" /> Training
                                        </h4>
                                        <ul className="space-y-2 text-sm text-gray-600">
                                            <li>• Maintenance Periodization</li>
                                            <li>• Corrective Exercise & Posture</li>
                                            <li>• Injury Prevention Drills</li>
                                            <li>• 1x Basic Physical Test</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-mindfit-dark mb-4 border-b pb-2">
                                            <Stethoscope className="h-4 w-4 text-mindfit-primary" /> Nutrition
                                        </h4>
                                        <ul className="space-y-2 text-sm text-gray-600">
                                            <li>• Group Nutrition Assessment</li>
                                            <li>• General Meal Guideline</li>
                                            <li>• Hydration Strategy</li>
                                            <li>• 1x Sesi Edukasi Gizi</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-auto bg-gray-50 p-4 rounded-xl text-xs text-gray-500 flex justify-between items-center">
                                    <span>1 Coach + 1 Nutritionist</span>
                                    <span className="font-semibold">+1 Coach = Inv. 1.5jt</span>
                                </div>
                            </div>
                        </div>

                        {/* Package 2: High Performance */}
                        <div className="bg-mindfit-dark rounded-3xl overflow-hidden shadow-2xl border border-gray-800 flex flex-col text-white transform lg:-translate-y-4 ring-4 ring-mindfit-secondary/20">
                            <div className="relative h-64 w-full">
                                <Image src="/academy_performance_high_1769940207480.png" alt="High Performance" fill className="object-cover" />
                                <div className="absolute top-4 left-4 bg-mindfit-secondary px-3 py-1 rounded text-xs font-bold text-white uppercase tracking-widest shadow-lg">
                                    Competition Ready
                                </div>
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">High Performance</h3>
                                        <p className="text-sm text-gray-400">Winning & Peak Performance</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-mindfit-secondary">Rp 7.2jt</div>
                                        <div className="text-xs text-gray-500">/Bulan (6 Atlet)</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                                    <div>
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-white mb-4 border-b border-white/10 pb-2">
                                            <Zap className="h-4 w-4 text-mindfit-secondary" /> Training
                                        </h4>
                                        <ul className="space-y-2 text-sm text-gray-300">
                                            <li>• Peaking Periodization (Power/Speed)</li>
                                            <li>• Sport Specific Agility</li>
                                            <li>• Pre & Post Complete Physical Test</li>
                                            <li>• Recovery Session & Monitoring</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="flex items-center gap-2 text-sm font-bold text-white mb-4 border-b border-white/10 pb-2">
                                            <Activity className="h-4 w-4 text-mindfit-secondary" /> Nutrition
                                        </h4>
                                        <ul className="space-y-2 text-sm text-gray-300">
                                            <li>• Personalized Meal Plan (BB/TB)</li>
                                            <li>• Game Day Nutrition Strategy</li>
                                            <li>• Supplementation Advice</li>
                                            <li>• Weekly Monitoring</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-auto bg-white/5 p-4 rounded-xl text-xs text-gray-400 flex justify-between items-center">
                                    <span>1 Coach + 1 Nutritionist</span>
                                    <span className="font-semibold text-white">+1 Coach = Inv. 1.5jt</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Consulting Section */}
            <section className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                        <div className="order-2 lg:order-1 relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="/academy_consulting_coach_1769940223162.png" alt="Consulting Process" fill className="object-cover" />
                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-2xl font-bold text-white italic">"We Design, You Execute. <br />Together We Win"</p>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="inline-block px-3 py-1 rounded bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
                                MindFit Performance Consulting
                            </div>
                            <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl mb-8">
                                Transfer of Knowledge <br />for Sustainable Success
                            </h2>

                            <div className="flex flex-col gap-8 border-l-2 border-gray-100 pl-8 relative">
                                {[
                                    { step: '01', title: 'Audit & Assessment', desc: 'Tes Fisik Awal, Diskusi Target Cabor, & Analisa Kebiasaan Makan.' },
                                    { step: '02', title: 'Program Handover', desc: 'Penyerahan Dokumen Program & Coaching Clinic (Demo Teknik & Scaling).' },
                                    { step: '03', title: 'Quality Control', desc: 'Spot check latihan, monitoring SOP, dan koreksi teknik lapangan.' },
                                    { step: '04', title: 'Monthly Evaluation', desc: 'Evaluasi progres, revisi program bulan depan, dan laporan kepatuhan nutrisi.' },
                                ].map((item, idx) => (
                                    <div key={idx} className="relative">
                                        <span className="absolute -left-[41px] top-0 h-5 w-5 rounded-full border-4 border-white bg-blue-500 shadow-sm" />
                                        <h3 className="text-lg font-bold text-mindfit-dark mb-1 flex items-center gap-2">
                                            <span className="text-blue-500/50 text-sm">Sesi {item.step}</span> {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Consulting Pricing */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="p-8 rounded-3xl border border-gray-200 bg-white hover:border-blue-200 hover:shadow-lg transition-all">
                            <h3 className="text-xl font-bold text-mindfit-dark mb-1">Standard Consultant</h3>
                            <p className="text-xs text-gray-500 mb-6 uppercase tracking-wider">Fokus: Standarisasi Latihan</p>
                            <div className="text-3xl font-bold text-blue-600 mb-6">Rp 2.5jt <span className="text-sm font-medium text-gray-400 text-black">/Bulan</span></div>

                            <ul className="space-y-3 mb-8">
                                <li className="flex gap-3 text-sm text-gray-700"><ClipboardCheck className="h-5 w-5 text-blue-500 shrink-0" /> 4x Kunjungan Fisik (Coach Lv 2)</li>
                                <li className="flex gap-3 text-sm text-gray-700"><ClipboardCheck className="h-5 w-5 text-blue-500 shrink-0" /> Program Latihan Bulanan</li>
                                <li className="flex gap-3 text-sm text-gray-700"><ClipboardCheck className="h-5 w-5 text-blue-500 shrink-0" /> Supervisi Pelatih Klub</li>
                            </ul>
                            <button className="w-full py-3 rounded-xl border border-blue-600 text-blue-600 font-bold hover:bg-blue-50">Choose Standard</button>
                        </div>

                        <div className="p-8 rounded-3xl border-2 border-blue-600 bg-blue-50/50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase">Recommended</div>
                            <h3 className="text-xl font-bold text-mindfit-dark mb-1">Pro Consultant</h3>
                            <p className="text-xs text-blue-600 mb-6 uppercase tracking-wider font-semibold">Fokus: High Performance</p>
                            <div className="text-3xl font-bold text-blue-600 mb-6">Rp 3.5jt <span className="text-sm font-medium text-gray-400 text-black">/Bulan</span></div>

                            <ul className="space-y-3 mb-8">
                                <li className="flex gap-3 text-sm text-gray-900 font-medium"><ClipboardCheck className="h-5 w-5 text-blue-600 shrink-0" /> 4x Kunjungan Fisik (Coach Lv 2)</li>
                                <li className="flex gap-3 text-sm text-gray-900 font-medium"><ClipboardCheck className="h-5 w-5 text-blue-600 shrink-0" /> 1x Kunjungan Nutrisi (Audit)</li>
                                <li className="flex gap-3 text-sm text-gray-900 font-medium"><ClipboardCheck className="h-5 w-5 text-blue-600 shrink-0" /> Program Latihan & Gizi Terintegrasi</li>
                                <li className="flex gap-3 text-sm text-gray-900 font-medium"><ClipboardCheck className="h-5 w-5 text-blue-600 shrink-0" /> Priority WA Consultation</li>
                            </ul>
                            <button className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20">Choose Pro</button>
                        </div>
                    </div>
                </div>
            </section>

            <FAQSection items={academyFAQs} title="Academy FAQs" subtitle="Pertanyaan seputar kerjasama tim dan performa." className="bg-gray-50" />

            <CTASection />
        </PageTransition>
    );
}
