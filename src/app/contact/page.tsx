import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import CTASection from '@/components/common/CTASection';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Kontak | MindFit',
    description: 'Hubungi MindFit untuk konsultasi program latihan dan nutrisi Anda.',
};

export default function ContactPage() {
    return (
        <main className="flex flex-col min-h-screen">
            {/* Header */}
            <section className="bg-mindfit-dark text-white py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-4xl lg:text-5xl font-black mb-4">Hubungi Kami</h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Punya pertanyaan tentang program atau ingin booking sesi konsultasi gratis? Tim kami siap membantu Anda.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info Card */}
                        <div className="bg-mindfit-dark text-white p-8 lg:p-12 rounded-3xl shadow-xl flex flex-col gap-10">
                            <div>
                                <h3 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Our Location</h3>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/10 rounded-xl">
                                        <MapPin className="h-6 w-6 text-mindfit-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">MindFit Studio HQ</h4>
                                        <p className="text-gray-400 mt-1 leading-relaxed">
                                            Jalan Kesehatan No. 123, <br />
                                            Jakarta Selatan, DKI Jakarta 12430
                                        </p>
                                        <a
                                            href="https://maps.google.com"
                                            target="_blank"
                                            className="text-mindfit-primary text-sm font-bold mt-2 inline-block hover:underline"
                                        >
                                            Lihat di Google Maps
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Contact Channels</h3>
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-white/10 rounded-xl">
                                            <Phone className="h-6 w-6 text-mindfit-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase tracking-wider">WhatsApp / Phone</p>
                                            <p className="text-lg font-bold">+62 812-3456-7890</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-white/10 rounded-xl">
                                            <Mail className="h-6 w-6 text-mindfit-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                                            <p className="text-lg font-bold">hello@mindfit.id</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Operating Hours</h3>
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/10 rounded-xl">
                                        <Clock className="h-6 w-6 text-mindfit-primary" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between gap-8 min-w-[200px]">
                                            <span className="text-gray-400">Senin - Jumat</span>
                                            <span className="font-bold">06:00 - 22:00</span>
                                        </div>
                                        <div className="flex justify-between gap-8 min-w-[200px]">
                                            <span className="text-gray-400">Sabtu</span>
                                            <span className="font-bold">07:00 - 20:00</span>
                                        </div>
                                        <div className="flex justify-between gap-8 min-w-[200px]">
                                            <span className="text-gray-400">Minggu</span>
                                            <span className="font-bold text-mindfit-primary">Libur / by Appointment</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-lg border border-gray-100">
                            <h2 className="text-2xl font-bold text-mindfit-dark mb-2">Kirim Pesan</h2>
                            <p className="text-gray-500 mb-8">Silakan isi formulir di bawah ini, kami akan membalas dalam 1x24 jam.</p>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-mindfit-dark mb-2">Nama Lengkap</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-mindfit-primary focus:ring-2 focus:ring-mindfit-primary/20 outline-none transition-all placeholder:text-gray-300" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-mindfit-dark mb-2">Nomor WhatsApp</label>
                                        <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-mindfit-primary focus:ring-2 focus:ring-mindfit-primary/20 outline-none transition-all placeholder:text-gray-300" placeholder="0812..." />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-mindfit-dark mb-2">Topik</label>
                                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-mindfit-primary focus:ring-2 focus:ring-mindfit-primary/20 outline-none transition-all bg-white text-gray-600">
                                        <option>Konsultasi Personal Training</option>
                                        <option>Program Nutritionist</option>
                                        <option>MindFit Academy (Team)</option>
                                        <option>Kerjasama / Corporate</option>
                                        <option>Lainnya</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-mindfit-dark mb-2">Pesan</label>
                                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-mindfit-primary focus:ring-2 focus:ring-mindfit-primary/20 outline-none transition-all placeholder:text-gray-300" placeholder="Ceritakan tujuan fitness Anda..."></textarea>
                                </div>

                                <button type="button" className="w-full py-4 rounded-xl bg-mindfit-dark text-white font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                                    <Send className="h-5 w-5" />
                                    Kirim Pesan
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Embed - Using a real embed URL for Jakarta Selatan from Google Maps */}
            <section className="h-[400px] w-full relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.03498871927!2d106.73277028987212!3d-6.284214227926127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1ec2422b423%3A0xbc0c44d621754877!2sJakarta%20Selatan%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1706859423543!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                />
            </section>

            <CTASection />
        </main>
    );
}
