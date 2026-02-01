import Image from 'next/image';
import { Target, Users, Lightbulb, Heart } from 'lucide-react';
import CTASection from '@/components/common/CTASection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Tentang Kami | MindFit',
    description: 'Mengenal lebih dekat visi dan misi MindFit dalam merevolusi kebugaran di Indonesia.',
};

export default function AboutPage() {
    return (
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
                        MindFit hadir untuk menghapus mitos "No Pain No Gain". Kami percaya pada "Smart Train, Sustainable Gain".
                    </p>
                </div>
            </section>

            {/* Our Story / Philosophy */}
            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
                            {/* Reuse an existing high quality image */}
                            <Image
                                src="/slider_gym_wide_1769938390826.png"
                                alt="MindFit Facility"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-mindfit-dark mb-6">Mengapa MindFit Ada?</h2>
                            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Kami melihat terlalu banyak orang yang cedera atau berhenti di tengah jalan karena program latihan yang tidak realistis. Industri kebugaran seringkali menjual "mimpi instant" yang berbahaya.
                                </p>
                                <p>
                                    MindFit didirikan oleh kolaborasi antara Praktisi Olahraga, Ahli Fisiologi, dan Nutrisi. Kami menggabungkan data klinis dengan program latihan.
                                </p>
                                <p className="font-bold text-mindfit-primary">
                                    Visi kami sederhana: Membuat masyarakat Indonesia bugar dengan cara yang benar, aman, dan terukur.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-20 bg-gray-50">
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
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1">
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

            {/* Stats/Numbers (Optional but adds credibility) */}
            <section className="py-16 bg-mindfit-dark text-white border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                        {[
                            { label: 'Member Aktif', value: '500+' },
                            { label: 'Trainer Bersertifikat', value: '25+' },
                            { label: 'Jam Latihan', value: '10k+' },
                            { label: 'Rating Puas', value: '4.9/5' },
                        ].map((stat, idx) => (
                            <div key={idx} className="p-4">
                                <div className="text-4xl font-black text-mindfit-primary mb-2">{stat.value}</div>
                                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection />
        </main>
    );
}
