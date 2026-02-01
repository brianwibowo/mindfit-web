import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Leaf, Brain, Activity, Utensils } from 'lucide-react';
import CTASection from '@/components/common/CTASection';
import PageTransition from '@/components/common/PageTransition';
import FAQSection from '@/components/home/FAQSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Nutritionist Program | MindFit',
    description: 'Program nutrisi berbasis sains untuk fat loss, performa, dan kesehatan jangka panjang.',
};

const nutritionFAQs = [
    {
        question: "Apakah meal plan ini menyiksa dan hambar?",
        answer: "Sama sekali tidak. Kami percaya diet terbaik adalah yang bisa Anda nikmati. Menu disesuaikan dengan preferensi rasa Anda (padang, western, home cooking) namun dengan takaran makro yang terkontrol."
    },
    {
        question: "Apakah saya harus masak sendiri?",
        answer: "Tidak wajib. Kami memberikan opsi panduan makan di luar (eating out guide) jika Anda sibuk, atau rekomendasi catering partner yang sudah kami kurasi."
    },
    {
        question: "Berapa cepat saya bisa turun berat badan?",
        answer: "Kami menargetkan penurunan yang sehat yaitu 0.5kg - 1kg per minggu untuk menjaga massa otot dan metabolisme tetap optimal. Cepat turun = cepat naik kembali (yoyo effect)."
    },
    {
        question: "Apakah suplemen wajib?",
        answer: "Suplemen hanya 'pelengkap'. Kami akan memaksimalkan nutrisi dari real food terlebih dahulu. Suplemen hanya direkomendasikan jika memang ada defisiensi atau kebutuhan performa khusus."
    }
];

export default function NutritionistPage() {
    return (
        <PageTransition>
            {/* Hero Section */}
            <section className="relative w-full h-screen min-h-[600px] flex items-center pt-20">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/nutrition_hero_main_1769939864762.png"
                        alt="Nutrition Consultation"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-mindfit-dark/90 via-mindfit-dark/70 to-transparent" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-20">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 mb-6">
                            <Leaf className="h-4 w-4 text-emerald-400" />
                            <span className="text-emerald-400 text-xs font-bold uppercase tracking-wide">Science-Based Nutrition</span>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-6">
                            Bukan Diet Ketat, <br />
                            Tapi <span className="text-emerald-400">Pola Makan Tepat.</span>
                        </h1>
                        <p className="text-lg text-gray-200 leading-relaxed mb-8">
                            Capai body goals Anda tanpa harus tersiksa kelaparan. Kami mendesain strategi nutrisi yang sesuai dengan metabolisme, preferensi rasa, dan gaya hidup Anda.
                        </p>
                        <div className="flex gap-4">
                            <Link
                                href="#packages"
                                className="flex items-center justify-center rounded-xl bg-emerald-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/30 transition-all hover:bg-emerald-600 hover:-translate-y-1"
                            >
                                Lihat Program
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-mindfit-dark sm:text-4xl mb-4">You Are What You Absorb</h2>
                        <p className="text-lg text-gray-600">
                            Banyak orang fokus pada apa yang mereka makan, tapi lupa bagaimana tubuh memprosesnya. Pendekatan kami mencakup 3 pilar utama:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Brain, title: 'Psychology', desc: 'Memperbaiki hubungan Anda dengan makanan. Stop emotional eating.' },
                            { icon: Activity, title: 'Metabolism', desc: 'Menghitung kebutuhan energi berdasarkan aktivitas dan komposisi tubuh.' },
                            { icon: Utensils, title: 'Sustainabilty', desc: 'Menu yang enak, mudah didapat, dan bisa dijalankan seumur hidup.' },
                        ].map((item, idx) => (
                            <div key={idx} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 text-center hover:bg-emerald-50/50 hover:border-emerald-100 transition-all group">
                                <div className="h-14 w-14 mx-auto bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-emerald-500">
                                    <item.icon className="h-7 w-7" />
                                </div>
                                <h3 className="text-xl font-bold text-mindfit-dark mb-3">{item.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Packages Section */}
            <section id="packages" className="py-24 bg-zinc-900 text-white relative overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-mindfit-primary/10 rounded-full blur-[100px]" />

                <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-3xl font-bold sm:text-4xl mb-2">Pilih Fokus Nutrisi Anda</h2>
                            <p className="text-gray-400">Investasi kesehatan mulai dari <span className="text-emerald-400 font-bold">Rp 650rb - 680rb / Bulan</span>.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Package 1 */}
                        <PackageCard
                            title="Nutrition Starter"
                            target="Pemula / Umum"
                            image="/nutrition_starter_habit_1769939880248.png"
                            focus="Habit & Lifestyle"
                            features={[
                                "Durasi Maksimal 4 Minggu",
                                "Konseling 1-on-1",
                                "Personalisasi Diet Program",
                                "Monitoring Mingguan"
                            ]}
                        />

                        {/* Package 2 */}
                        <PackageCard
                            title="Transformation"
                            target="Fitness Client / Umum"
                            image="/nutrition_transform_body_1769939895099.png"
                            focus="Fat Loss & Body Comp"
                            highlight
                            features={[
                                "Durasi Maksimal 4 Minggu",
                                "Full Body Assessment Analysis",
                                "Meal Plan Defisit/Surplus",
                                "Basic Macro Education"
                            ]}
                        />

                        {/* Package 3 */}
                        <PackageCard
                            title="Performance"
                            target="Advanced / Athlete"
                            image="/nutrition_performance_athlete_1769939913945.png"
                            focus="Performance & Recovery"
                            features={[
                                "Durasi Maksimal 4 Minggu",
                                "Pre/Post Workout Nutrition",
                                "Suplementasi Strategy",
                                "Advanced Macro Cycling"
                            ]}
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <FAQSection items={nutritionFAQs} title="Tanya Jawab Nutrisi" subtitle="Pahami cara kerja metabolisme Anda sebelum memulai." />

            {/* CTA Section */}
            <CTASection />
        </PageTransition>
    );
}

function PackageCard({
    title,
    target,
    image,
    focus,
    features,
    highlight = false
}: {
    title: string,
    target: string,
    image: string,
    focus: string,
    features: string[],
    highlight?: boolean
}) {
    return (
        <div className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white text-mindfit-dark transition-all duration-300 ${highlight ? 'ring-4 ring-emerald-500 transform lg:-translate-y-4 shadow-2xl shadow-emerald-900/20' : 'hover:-translate-y-2'}`}>
            <div className="relative h-56 w-full overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider bg-emerald-500 px-2 py-1 rounded w-fit mb-1">{focus}</p>
                    <h3 className="text-2xl font-bold">{title}</h3>
                </div>
            </div>

            <div className="p-8 flex flex-col flex-1">
                <div className="mb-6 flex-1">
                    <p className="text-sm text-gray-500 mb-4 font-medium flex items-center gap-2">
                        Target: <span className="text-mindfit-dark font-bold">{target}</span>
                    </p>
                    <ul className="space-y-3">
                        {features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <button className={`w-full rounded-xl py-3 font-bold transition-all ${highlight ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-gray-100 text-mindfit-dark hover:bg-gray-200'}`}>
                    Pilih Program
                </button>
            </div>
        </div>
    )
}
