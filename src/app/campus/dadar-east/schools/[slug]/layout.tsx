"use client";
import React, { useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { Menu, X, ArrowLeft, Home, Info, BookOpen, Building2, HelpCircle, Award, Image as ImageIcon, Bell, Phone } from 'lucide-react';

interface SchoolTheme {
  primaryText: string;
  heroGradient: string;
  badgeType: string;
  badgeMedium: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  iconWrapperBg: string;
  cardBorderHover: string;
  buttonText: string;
  bulletColor: string;
}

const themeMap: Record<string, { title: string; theme: SchoolTheme; phone: string; email: string }> = {
  "kg-balodyan": {
    title: "IES KG & Balodyan",
    phone: "+91 22 2419 9001",
    email: "kg.balodyan@ies.edu",
    theme: {
      primaryText: "text-[#751308]",
      heroGradient: "from-[#fffc05] via-[#ffcf05] to-[#751308]",
      badgeType: "bg-yellow-50 text-yellow-800 border-yellow-300/40",
      badgeMedium: "bg-red-50 text-red-800 border-red-200/50",
      accentBg: "bg-[#751308]",
      accentHoverBg: "hover:bg-[#5c0d05]",
      accentText: "text-[#751308]",
      iconWrapperBg: "bg-yellow-50 border-yellow-250/30 text-[#751308]",
      cardBorderHover: "hover:border-[#751308]/30",
      buttonText: "text-[#751308]",
      bulletColor: "text-[#751308]"
    }
  },
  "dhamdhere-primary": {
    title: "IES Padamakar Dhamdhere Primary",
    phone: "+91 22 2419 9002",
    email: "pdemp.primary@ies.edu",
    theme: {
      primaryText: "text-[#b0261b]",
      heroGradient: "from-[#b0261b] via-[#61150e] to-slate-950",
      badgeType: "bg-blue-50 text-blue-800 border-blue-200/50",
      badgeMedium: "bg-red-50 text-red-800 border-red-200/50",
      accentBg: "bg-[#b0261b]",
      accentHoverBg: "hover:bg-[#8c1e15]",
      accentText: "text-[#b0261b]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#b0261b]",
      cardBorderHover: "hover:border-[#b0261b]/30",
      buttonText: "text-[#b0261b]",
      bulletColor: "text-[#b0261b]"
    }
  },
  "patkar-primary": {
    title: "IES Patkar Guruji Primary",
    phone: "+91 22 2419 9003",
    email: "patkar.marathi@ies.edu",
    theme: {
      primaryText: "text-[#78350f]",
      heroGradient: "from-[#d97706] via-[#78350f] to-slate-955",
      badgeType: "bg-amber-50 text-amber-800 border-amber-200/50",
      badgeMedium: "bg-amber-100 text-amber-900 border-amber-300/40",
      accentBg: "bg-[#78350f]",
      accentHoverBg: "hover:bg-[#5c280a]",
      accentText: "text-[#78350f]",
      iconWrapperBg: "bg-amber-50 border-amber-100/60 text-[#78350f]",
      cardBorderHover: "hover:border-[#78350f]/30",
      buttonText: "text-[#78350f]",
      bulletColor: "text-[#78350f]"
    }
  },
  "vnsule": {
    title: "IES V N Sule Guruji Secondary",
    phone: "+91 22 2419 9004",
    email: "vnsule.secondary@ies.edu",
    theme: {
      primaryText: "text-[#963932]",
      heroGradient: "from-[#963932] via-[#5c221e] to-slate-950",
      badgeType: "bg-red-50 text-red-800 border-red-200/50",
      badgeMedium: "bg-slate-100 text-slate-800 border-slate-200",
      accentBg: "bg-[#963932]",
      accentHoverBg: "hover:bg-[#7a2e28]",
      accentText: "text-[#963932]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#963932]",
      cardBorderHover: "hover:border-[#963932]/30",
      buttonText: "text-[#963932]",
      bulletColor: "text-[#963932]"
    }
  },
  "raja-shivaji": {
    title: "IES Raja Shivaji Secondary",
    phone: "+91 22 2419 9005",
    email: "rsv.marathi@ies.edu",
    theme: {
      primaryText: "text-[#b0261b]",
      heroGradient: "from-[#b0261b] via-[#61150e] to-slate-950",
      badgeType: "bg-emerald-50 text-emerald-800 border-emerald-250/30",
      badgeMedium: "bg-red-50 text-red-800 border-red-200/50",
      accentBg: "bg-[#b0261b]",
      accentHoverBg: "hover:bg-[#8c1e15]",
      accentText: "text-[#b0261b]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#b0261b]",
      cardBorderHover: "hover:border-[#b0261b]/30",
      buttonText: "text-[#b0261b]",
      bulletColor: "text-[#b0261b]"
    }
  },
  "digambar-patkar": {
    title: "IES Digambar Patkar Secondary",
    phone: "+91 22 2419 9006",
    email: "dpv.marathi@ies.edu",
    theme: {
      primaryText: "text-[#963932]",
      heroGradient: "from-[#963932] via-[#5c221e] to-slate-950",
      badgeType: "bg-emerald-50 text-emerald-800 border-emerald-250/30",
      badgeMedium: "bg-orange-50 text-orange-800 border-orange-200/45",
      accentBg: "bg-[#963932]",
      accentHoverBg: "hover:bg-[#7a2e28]",
      accentText: "text-[#963932]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#963932]",
      cardBorderHover: "hover:border-[#963932]/30",
      buttonText: "text-[#963932]",
      bulletColor: "text-[#963932]"
    }
  }
};

export default function SchoolLayout({ children }: { children: React.ReactNode }) {
  const params = useParams();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const slug = (params.slug as string) || "kg-balodyan";
  const schoolConfig = themeMap[slug] || themeMap["kg-balodyan"];
  const { title, theme, phone, email } = schoolConfig;

  const navLinks = [
    { name: 'Home', href: `/campus/dadar-east/schools/${slug}`, icon: Home },
    { name: 'About', href: `/campus/dadar-east/schools/${slug}/about`, icon: Info },
    { name: 'Curriculum', href: `/campus/dadar-east/schools/${slug}/curriculum`, icon: BookOpen },
    { name: 'Infrastructure', href: `/campus/dadar-east/schools/${slug}/infrastructure`, icon: Building2 },
    { name: 'Methods', href: `/campus/dadar-east/schools/${slug}/teaching-methods`, icon: HelpCircle },
    { name: 'Activities', href: `/campus/dadar-east/schools/${slug}/activities`, icon: Award },
    { name: 'Gallery', href: `/campus/dadar-east/schools/${slug}/gallery`, icon: ImageIcon },
    { name: 'Notice', href: `/campus/dadar-east/schools/${slug}/notice`, icon: Bell },
    { name: 'Contact', href: `/campus/dadar-east/schools/${slug}/contact`, icon: Phone }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-100 selection:text-[#963932] antialiased scroll-smooth flex flex-col">
      
      {/* --- DYNAMIC SCHOOL NAVBAR --- */}
      <nav className="fixed top-0 w-full bg-white/98 backdrop-blur-md border-b border-slate-200 z-50 transition-smooth">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            
            {/* School Branding */}
            <a href={`/campus/dadar-east/schools/${slug}`} className="flex-shrink-0 flex items-center space-x-3 hover:opacity-90 transition-smooth">
              <img 
                src="/images/ies_logo.png" 
                alt="IES Logo" 
                className="h-10 w-auto object-contain" 
              />
              <div>
                <span className={`text-[11px] sm:text-xs font-serif font-black tracking-tight block leading-none ${theme.primaryText}`}>
                  {title.toUpperCase()}
                </span>
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-1 block">
                  Dadar East Campus division
                </span>
              </div>
            </a>

            {/* Desktop Navigation Link Row */}
            <div className="hidden xl:flex space-x-1 items-center">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-smooth ${
                      isActive 
                        ? `${theme.accentBg} text-white shadow-sm` 
                        : `text-slate-600 hover:${theme.accentText} hover:bg-slate-50`
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>

            {/* Back to Dadar East Campus Hub Button */}
            <div className="hidden xl:flex items-center space-x-3">
              <a
                href="/campus/dadar-east"
                className="inline-flex items-center justify-center px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-600 hover:text-white bg-slate-50 hover:bg-slate-900 border border-slate-200 hover:border-transparent rounded-lg transition-smooth shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                <span>Campus Hub</span>
              </a>
            </div>

            {/* Mobile Drawer Trigger Button */}
            <div className="xl:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-655 hover:text-slate-950 hover:bg-slate-50 focus:outline-none transition-smooth"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 max-h-[85vh] overflow-y-auto space-y-1.5 animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <div key={item.name} className="border-b border-slate-50 pb-1.5 last:border-0 last:pb-0">
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-smooth ${
                      isActive 
                        ? `${theme.accentBg} text-white shadow-sm` 
                        : `text-slate-700 hover:${theme.accentText} hover:bg-slate-50`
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
                href="/campus/dadar-east"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border border-slate-200 rounded-lg text-center"
              >
                Back to Dadar East Campus Hub
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* --- MAIN PAGE WORKSPACE --- */}
      <main className="flex-grow">
        {children}
      </main>

      {/* --- DYNAMIC SCHOOL SPECIFIC FOOTER --- */}
      <footer className="bg-slate-900 text-slate-350 border-t border-slate-800 py-12 select-none shrink-0 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Logo details */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img 
                  src="/images/ies_logo.png" 
                  alt="IES Logo" 
                  className="h-10 w-auto object-contain brightness-0 invert" 
                />
                <div>
                  <span className="text-white text-xs font-serif font-black tracking-tight block leading-none">
                    {title.toUpperCase()}
                  </span>
                  <span className="text-[8px] text-[#D4AF37] font-bold tracking-wider uppercase mt-1 block">
                    Dadar East Campus • Established 1912
                  </span>
                </div>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed">
                An academic division of Indian Education Society (IES) residing in Hindu Colony, Dadar East campus. Committed to delivering standard educational outcomes.
              </p>
            </div>

            {/* School Menu Links */}
            <div className="space-y-3">
              <h4 className={`font-extrabold text-[10px] tracking-widest uppercase border-l-2 pl-2.5 text-white border-l-[#D4AF37]`}>
                School Navigation
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                {navLinks.slice(0, 8).map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className={`hover:${theme.accentText} transition-smooth flex items-center`}>
                      <ChevronRight className="w-3 h-3 mr-0.5" />
                      <span>{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Office details */}
            <div className="space-y-3">
              <h4 className={`font-extrabold text-[10px] tracking-widest uppercase border-l-2 pl-2.5 text-white border-l-[#D4AF37]`}>
                Office Contact Details
              </h4>
              <ul className="space-y-2 text-[10px] sm:text-xs text-slate-400 font-semibold leading-relaxed">
                <li>Raja Shivaji Vidyalaya Hindu Colony, Dadar (E), Mumbai - 400014.</li>
                <li>Phone: {phone}</li>
                <li>Email: {email}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-[9px] font-bold tracking-widest uppercase text-slate-500 gap-4">
            <div>
              © 2026 {title} - All Rights Reserved
            </div>
            <div className="flex space-x-4">
              <a href="/disclaimer" className="hover:text-slate-350">Disclaimer</a>
              <span>|</span>
              <a href="/privacy" className="hover:text-slate-350">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
