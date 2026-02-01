'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: 'Fitness Center', href: '/' },
    { name: 'Nutritionist', href: '/nutritionist' },
    { name: 'Akademi', href: '/akademi' },
    { name: 'Personal Trainer', href: '/trainers' },
    { name: 'Tentang Kami', href: '/about' },
    { name: 'Kontak', href: '/contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/favicon.ico"
              alt="MindFit Logo"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg"
            />
            <span className="text-2xl font-black tracking-tight text-mindfit-dark">
              MindFit<span className="text-mindfit-primary">.id</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "text-sm font-medium transition-colors hover:text-mindfit-primary",
                  pathname === item.href ? "text-mindfit-primary" : "text-gray-600"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex">
            <Link
              href="/register"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-mindfit-primary to-emerald-400 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-mindfit-primary/20 transition-all hover:shadow-xl hover:shadow-mindfit-primary/30 active:scale-95"
            >
              Klaim Membership
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 text-mindfit-dark hover:bg-gray-100 rounded-lg"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Sidebar (Sheet) */}
      <div
        className={clsx(
          "fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm transition-opacity lg:hidden",
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={clsx(
          "fixed inset-y-0 right-0 z-[61] w-full max-w-xs bg-white p-6 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <Image
              src="/favicon.ico"
              alt="MindFit Logo"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg"
            />
            <span className="text-xl font-black tracking-tight text-mindfit-dark">
              MindFit<span className="text-mindfit-primary">.id</span>
            </span>
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                pathname === item.href
                  ? "bg-mindfit-primary/10 text-mindfit-primary"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-8 border-t border-gray-100 pt-8">
          <Link
            href="/register"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-mindfit-primary px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-mindfit-primary/25 transition-transform active:scale-95"
          >
            Klaim Membership
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </>
  );
}
