"use client";
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, Home, Info, GraduationCap, Phone } from 'lucide-react';

export default function CampusLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/campus/dadar-east', icon: Home },
    { name: 'About', href: '/campus/dadar-east/about', icon: Info },
    { name: 'Admissions', href: '/campus/dadar-east/admissions', icon: GraduationCap },
    { name: 'Contact', href: '/campus/dadar-east/contact', icon: Phone }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#963932] antialiased scroll-smooth flex flex-col">
      {/* --- CAMPUS SPECIFIC NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white/98 backdrop-blur-md border-b border-slate-200 z-50 transition-smooth">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo & Brand Identity */}
            <a href="/campus/dadar-east" className="flex-shrink-0 flex items-center space-x-3 hover:opacity-90 transition-smooth">
              <img 
                src="/images/ies_logo.png" 
                alt="IES Logo" 
                className="h-12 w-auto object-contain" 
              />
              <div>
                <span className="text-xs sm:text-base font-serif font-black text-[#963932] tracking-tight block leading-none">RAJA SHIVAJI VIDYASANKUL</span>
                <span className="text-[9px] text-[#D4AF37] font-bold tracking-wider uppercase mt-1 block">Dadar (E) Flagship Campus • Estd. 1912</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex space-x-1 items-center">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-smooth ${
                      isActive 
                        ? 'bg-[#963932] text-white shadow-sm' 
                        : 'text-slate-650 hover:text-[#963932] hover:bg-red-50/50'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>

            {/* Back to IES Portal Action */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="/"
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-white bg-slate-50 hover:bg-[#963932] border border-slate-200 hover:border-transparent rounded-lg transition-smooth shadow-2xs"
              >
                <span>Back to Main IES Portal</span>
                <ChevronRight className="w-3.5 h-3.5 ml-1 text-[#D4AF37]" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-50 focus:outline-none transition-smooth"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-slate-250 px-4 pt-2 pb-6 max-h-[85vh] overflow-y-auto space-y-2 animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <div key={item.name} className="border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-smooth ${
                      isActive 
                        ? 'bg-[#963932] text-white shadow-sm' 
                        : 'text-slate-700 hover:text-[#963932] hover:bg-red-50/20'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </a>
                </div>
              );
            })}
            <div className="pt-4 px-3">
              <a
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border border-slate-200 rounded-lg text-center"
              >
                Back to Main Portal
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* --- CONTENT WORKSPACE --- */}
      <main className="flex-grow">
        {children}
      </main>

      {/* --- CAMPUS SPECIFIC FOOTER --- */}
      <footer className="bg-slate-950 text-slate-350 border-t border-slate-800 py-12 select-none shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Identity Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img 
                  src="/images/ies_logo.png" 
                  alt="IES Logo" 
                  className="h-10 w-auto object-contain brightness-0 invert" 
                />
                <div>
                  <span className="text-white text-xs font-serif font-black tracking-tight block leading-none">RAJA SHIVAJI VIDYASANKUL</span>
                  <span className="text-[8px] text-[#D4AF37] font-bold tracking-wider uppercase mt-1 block">Dadar East Campus • Founded 1912</span>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed font-medium">
                Part of the Indian Education Society (IES) network. A historic center of learning in Hindu Colony, Dadar East, providing quality value-added instruction for over a century.
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-3">
              <h4 className="text-white font-extrabold text-[10px] tracking-widest uppercase border-l-2 border-[#963932] pl-2.5">
                Campus Navigation
              </h4>
              <ul className="space-y-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                {navLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="hover:text-[#D4AF37] transition-smooth flex items-center">
                      <ChevronRight className="w-3 h-3 mr-1 text-[#963932]" />
                      <span>{item.name} Page</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/" className="hover:text-[#D4AF37] transition-smooth flex items-center">
                    <ChevronRight className="w-3 h-3 mr-1 text-[#963932]" />
                    <span>IES Main Website</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details Column */}
            <div className="space-y-3">
              <h4 className="text-white font-extrabold text-[10px] tracking-widest uppercase border-l-2 border-[#963932] pl-2.5">
                Central Desk Details
              </h4>
              <ul className="space-y-2 text-[10px] sm:text-xs text-slate-400 font-semibold leading-relaxed">
                <li>Hindu Colony, Dadar (East), Mumbai - 400014</li>
                <li>Phone: +91 22 2419 9000</li>
                <li>Email: rsv.info@ies.edu</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-900 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-[9px] font-bold tracking-widest uppercase text-slate-500 gap-4">
            <div>
              © 2026 Indian Education Society (IES) - Dadar East Campus
            </div>
            <div className="flex space-x-4">
              <span className="text-[#D4AF37]">Value Addition Through Education</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
