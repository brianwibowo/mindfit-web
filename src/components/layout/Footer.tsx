import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-mindfit-dark text-white pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Image src="/favicon.ico" alt="MindFit Logo" width={40} height={40} className="rounded-xl" />
                            <span className="text-2xl font-black tracking-tight text-white">MindFit.id</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Platform personal health & fitness coaching yang menggabungkan latihan fisik, pengaturan nutrisi, dan edukasi kebugaran berbasis sports science.
                        </p>
                        <p className="text-mindfit-primary text-sm font-bold italic">
                            Train smart. Live balanced.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                                <Instagram className="h-5 w-5 text-mindfit-primary" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                                <Facebook className="h-5 w-5 text-mindfit-primary" />
                            </Link>
                            <Link href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                                <Twitter className="h-5 w-5 text-mindfit-primary" />
                            </Link>
                        </div>
                    </div>

                    {/* Layanan */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Layanan</h3>
                        <ul className="space-y-3 text-gray-400">
                            <li><Link href="/trainers" className="hover:text-mindfit-primary transition-colors">Personal Training</Link></li>
                            <li><Link href="#" className="hover:text-mindfit-primary transition-colors">Fitness Cloud</Link></li>
                            <li><Link href="/nutritionist" className="hover:text-mindfit-primary transition-colors">Nutrition Plan</Link></li>
                            <li><Link href="/akademi" className="hover:text-mindfit-primary transition-colors">MindFit Academy</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Company</h3>
                        <ul className="space-y-3 text-gray-400">
                            <li><Link href="/about" className="hover:text-mindfit-primary transition-colors">Tentang Kami</Link></li>
                            <li><Link href="/akademi" className="hover:text-mindfit-primary transition-colors">MindFit Akademi</Link></li>
                            <li><Link href="#" className="hover:text-mindfit-primary transition-colors">Karir</Link></li>
                            <li><Link href="/contact" className="hover:text-mindfit-primary transition-colors">Hubungi Kami</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Kontak</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-mindfit-primary shrink-0 mt-0.5" />
                                <span className="text-sm">Jl. Example Boulevard No. 88, Jakarta Selatan, Indonesia</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-mindfit-primary shrink-0" />
                                <span className="text-sm">hello@mindfit.id</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-mindfit-primary shrink-0" />
                                <span className="text-sm">+62 812-3456-7890</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} MindFit.id. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
