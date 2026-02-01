import Image from 'next/image';
import { Dumbbell, Salad, Instagram, Twitter, Linkedin } from 'lucide-react';
import CTASection from '@/components/common/CTASection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Trainers & Nutritionists | MindFit',
    description: 'Temui tim ahli kami yang siap membantu Anda mencapai target kebugaran.',
};

const coaches = [
    {
        name: 'Coach Budi Santoso',
        role: 'Head of Performance',
        spec: 'Strength & Conditioning',
        exp: '10+ Years',
        seed: 'Felix',
        color: 'bg-blue-50 text-blue-600'
    },
    {
        name: 'Coach Sarah Wijaya',
        role: 'Senior Personal Trainer',
        spec: 'Fat Loss & Hypertrophy',
        exp: '7 Years',
        seed: 'Aneka',
        color: 'bg-orange-50 text-orange-600'
    },
    {
        name: 'Coach Reza Pratama',
        role: 'Functional Specialist',
        spec: 'Mobility & Injury Rehab',
        exp: '5 Years',
        seed: 'Jake',
        color: 'bg-teal-50 text-teal-600'
    },
    {
        name: 'Coach Diana Putri',
        role: 'Group Class Instructor',
        spec: 'HIIT & Cardio',
        exp: '4 Years',
        seed: 'Sura',
        color: 'bg-pink-50 text-pink-600'
    }
];

const nutritionists = [
    {
        name: 'Dr. Amanda Liem, M.Gizi',
        role: 'Lead Nutritionist',
        spec: 'Clinical Nutrition',
        exp: '8 Years',
        seed: 'Maria',
        color: 'bg-emerald-50 text-emerald-600'
    },
    {
        name: 'Kevin Tan',
        role: 'Sports Nutritionist',
        spec: 'Performance Fueling',
        exp: '5 Years',
        seed: 'Create',
        color: 'bg-indigo-50 text-indigo-600'
    }
];

export default function TrainersPage() {
    return (
        <main className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center bg-mindfit-dark text-white overflow-hidden pt-20">
                {/* Background Image - Reusing academy team hero for "team" vibe */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/academy_hero_team_1769940189550.png"
                        alt="MindFit Trainers"
                        fill
                        className="object-cover opacity-40 blur-sm scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-mindfit-dark via-mindfit-dark/60 to-transparent" />
                </div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl lg:text-6xl font-black text-white mb-4">Meet The Experts</h1>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                        Tim profesional bersertifikat yang menggabungkan passion dan sains untuk membantu Anda.
                    </p>
                </div>
            </section>

            {/* Coaches Section */}
            <section className="py-20 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="p-3 bg-mindfit-dark text-white rounded-xl">
                            <Dumbbell className="h-6 w-6" />
                        </div>
                        <h2 className="text-3xl font-bold text-mindfit-dark">Fitness Coaches</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coaches.map((coach, idx) => (
                            <TrainerCard key={idx} data={coach} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Nutritionists Section */}
            <section className="py-20 bg-gray-50 border-t border-gray-200">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex items-center gap-4 mb-12">
                        <div className="p-3 bg-emerald-500 text-white rounded-xl">
                            <Salad className="h-6 w-6" />
                        </div>
                        <h2 className="text-3xl font-bold text-mindfit-dark">Nutritionists</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {nutritionists.map((nutri, idx) => (
                            <TrainerCard key={idx} data={nutri} />
                        ))}
                    </div>
                </div>
            </section>

            <CTASection />
        </main>
    );
}

function TrainerCard({ data }: { data: any }) {
    return (
        <div className="group bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
            <div className={`aspect-square rounded-2xl overflow-hidden mb-6 ${data.color} relative`}>
                <Image
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${data.seed}`}
                    alt={data.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>
            <div>
                <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${data.color.replace('bg-', 'text-').replace('50', '600')} bg-opacity-0`}>
                    {data.role}
                </p>
                <h3 className="text-xl font-bold text-mindfit-dark mb-1">{data.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{data.exp} Experience</p>

                <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 font-semibold mb-3">Specialization:</p>
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                        {data.spec}
                    </span>

                    <div className="flex gap-3 mt-6 text-gray-400">
                        <Instagram className="h-4 w-4 hover:text-mindfit-primary cursor-pointer transition-colors" />
                        <Twitter className="h-4 w-4 hover:text-mindfit-primary cursor-pointer transition-colors" />
                        <Linkedin className="h-4 w-4 hover:text-mindfit-primary cursor-pointer transition-colors" />
                    </div>
                </div>
            </div>
        </div>
    )
}
