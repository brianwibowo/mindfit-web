import Image from 'next/image';
import { Target, Users, Lightbulb, Heart, User } from 'lucide-react';
import CTASection from '@/components/common/CTASection';
import PageTransition from '@/components/common/PageTransition';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tentang Kami | MindFit',
    description: 'Mengenal lebih dekat visi dan misi MindFit dalam merevolusi kebugaran di Indonesia.',
};

export default function AboutPage() {
    return (
        <PageTransition>
            <main className="flex flex-col min-h-screen">
                {/* Hero Section */}
                <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center bg-mindfit-dark text-white overflow-hidden pt-20">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-mindfit-primary/20 rounded-full blur-[100px]" />

                    <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 text-center">
                        <h1 className="text-4xl lg:text-7xl font-black tracking-tight mb-8">
                            Revolusi Kebugaran <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mindfit-primary to-emerald-400">
                                Berbasis Sains
                            </span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            MindFit.id adalah platform personal health & fitness coaching yang menggabungkan latihan fisik, pengaturan nutrisi, dan edukasi kebugaran berbasis sports science.
                        </p>
                    </div>
                </section>

                {/* Our Story / Philosophy */}
                <section className="py-20 bg-white">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500 order-2 lg:order-1">
                                {/* Reuse an existing high quality image */}
                                <Image
                                    src="/slider_gym_wide_1769938390826.png"
                                    alt="MindFit Facility"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="order-1 lg:order-2">
                                <h2 className="text-3xl font-bold text-mindfit-dark mb-6">Tentang MindFit.id</h2>
                                <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                                    <p>
                                        MindFit.id bukan sekadar tempat fitness, tapi layanan personal health & fitness coaching yang dirancang untuk kamu yang punya aktivitas padat tapi tetap ingin hidup sehat secara terarah. Tersedia secara <strong>Online & Offline</strong>.
                                    </p>
                                    <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-mindfit-primary">
                                        <h3 className="font-bold text-mindfit-dark text-base mb-2">3 Pilar Utama MindFit.id:</h3>
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center gap-2">💪 <span className="font-semibold">Fitness Centre</span> - Latihan fisik terstruktur.</li>
                                            <li className="flex items-center gap-2">🥗 <span className="font-semibold">Nutritionist</span> - Pengaturan nutrisi personal.</li>
                                            <li className="flex items-center gap-2">📖 <span className="font-semibold">Sports Science Education</span> - Edukasi berbasis sains.</li>
                                        </ul>
                                    </div>
                                    <p>
                                        Setiap program disusun personal, menyesuaikan tujuan, kondisi tubuh, dan gaya hidupmu didampingi oleh personal trainer profesional, ahli gizi, dan sistem berbasis teknologi agar latihan berjalan aman, efektif, dan berkelanjutan. ⚙️✨
                                    </p>
                                    <p className="font-bold text-mindfit-primary italic text-xl">
                                        "Train smart. Live balanced."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Founders Section */}
                <section className="py-20 bg-gray-50">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-mindfit-dark">Visionary Leaders</h2>
                            <p className="text-gray-500 mt-2">Dibalik visi MindFit untuk menyehatkan Indonesia.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                            {/* Founder */}
                            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group hover:-translate-y-2 transition-transform duration-300">
                                <div className="aspect-[4/3] w-full bg-gray-200 relative overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400">
                                        <User className="h-24 w-24 opacity-20" />
                                    </div>
                                    {/* Placeholder for Founder Image */}
                                    {/* <Image src="..." alt="Founder" fill className="object-cover" /> */}
                                </div>
                                <div className="p-8 text-center flex-1">
                                    <h3 className="text-2xl font-bold text-mindfit-dark mb-1">Nama Founder</h3>
                                    <p className="text-mindfit-primary font-bold uppercase tracking-widest text-xs mb-4">Founder & CEO</p>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        "Visi saya adalah menciptakan ekosistem kebugaran yang mengedepankan sains dan empati, bukan intimidasi."
                                    </p>
                                </div>
                            </div>

                            {/* Co-Founder */}
                            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group hover:-translate-y-2 transition-transform duration-300">
                                <div className="aspect-[4/3] w-full bg-gray-200 relative overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400">
                                        <User className="h-24 w-24 opacity-20" />
                                    </div>
                                    {/* Placeholder for Co-Founder Image */}
                                </div>
                                <div className="p-8 text-center flex-1">
                                    <h3 className="text-2xl font-bold text-mindfit-dark mb-1">Nama Co-Founder</h3>
                                    <p className="text-mindfit-primary font-bold uppercase tracking-widest text-xs mb-4">Co-Founder & COO</p>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        "Kami memastikan setiap operasional berjalan mulus agar member mendapatkan pengalaman terbaik."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Grid */}
                <section className="py-20 bg-white">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold text-mindfit-dark">Core Values</h2>
                            <p className="text-gray-500 mt-2">Prinsip yang kami pegang teguh dalam setiap sesi latihan.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { icon: Lightbulb, title: 'Science First', desc: 'Setiap gerakan dan meal plan memiliki dasar ilmiah yang jelas.' },
                                { icon: Heart, title: 'Human Centric', desc: 'Kami melatih manusia, bukan robot. Empati adalah kunci kami.' },
                                { icon: Target, title: 'Result Oriented', desc: 'Kami fokus pada progres nyata, bukan sekadar keringat.' },
                                { icon: Users, title: 'Inclusive Community', desc: 'Gym untuk semua level. Tidak ada intimidasi, hanya dukungan.' },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
                                    <div className="h-12 w-12 bg-mindfit-primary/10 rounded-xl flex items-center justify-center text-mindfit-primary mb-6">
                                        <item.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-xl font-bold text-mindfit-dark mb-3">{item.title}</h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <CTASection />
            </main>
        </PageTransition>
    );
}
