"use client";
import React, { useState } from 'react';
import { 
  ChevronDown, Menu, X, BookOpen, GraduationCap, 
  Award, Briefcase, Users, FileText, Image as ImageIcon, Phone
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/#home' },
    {
      name: 'About',
      href: '/about',
      dropdown: [
        { name: 'About IES', href: '/about', icon: BookOpen, desc: 'Our legacy and educational principles since 1912.' },
        { name: 'President’s Message', href: '/about/presidents-message', icon: Users, desc: 'A word from our leadership.' },
        { name: 'Governing Council', href: '/about/governing-council', icon: GraduationCap, desc: 'Meet the visionaries behind the trust.' }
      ]
    },
    {
      name: 'Campus',
      href: '/campus',
      dropdown: [
        { name: 'State Board Schools', href: '/campus#state-board', icon: BookOpen, desc: 'Local secondary & primary curriculum schools.' },
        { name: 'ICSE & CBSE Board', href: '/campus#icse-board', icon: GraduationCap, desc: 'National board affiliated educational wings.' },
        { name: 'Colleges & Institutes', href: '/campus#colleges', icon: Award, desc: 'Higher learning academic networks.' }
      ]
    },
    { name: 'Achievements', href: '/achievements' },
    {
      name: 'Media',
      href: '/media/magazine',
      dropdown: [
        { name: 'Magazines', href: '/media/magazine', icon: FileText, desc: 'Annual prints, newsletters, and circulars.' },
        { name: 'Photo Gallery', href: '/media/photo-gallery', icon: ImageIcon, desc: 'Glimpses of cultural events and sports meets.' }
      ]
    },
    {
      name: 'Careers',
      href: '/careers/opportunities',
      dropdown: [
        { name: 'Opportunities', href: '/careers/opportunities', icon: Users, desc: 'Current openings for faculty and administration.' },
        { name: 'Online Application', href: '/careers/apply', icon: Briefcase, desc: 'Submit candidate profiles directly.' }
      ]
    },
    { name: 'Alumni', href: '/alumni' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 z-50 transition-smooth">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo & Brand Identity */}
          <a href="/#home" className="flex-shrink-0 flex items-center space-x-3 hover:opacity-90 transition-smooth">
            <img 
              src="/images/ies_logo.png" 
              alt="IES Logo" 
              className="h-12 w-auto object-contain" 
            />
            <div className="hidden sm:block">
              <span className="text-sm font-black text-slate-900 tracking-tight block leading-none">INDIAN EDUCATION SOCIETY</span>
              <span className="text-[10px] text-[#b0261b] font-bold tracking-widest uppercase">Estd. 1912</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex space-x-1 items-center">
            {navLinks.map((item) => (
              <div 
                key={item.name} 
                className="relative group"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <button 
                    onClick={() => toggleDropdown(item.name)}
                    className="flex items-center space-x-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-[#b0261b] hover:bg-slate-50 rounded-lg transition-smooth focus:outline-none"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-[#b0261b] hover:bg-slate-50 rounded-lg transition-smooth block"
                  >
                    {item.name}
                  </a>
                )}

                {/* Dropdown Panel */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-1 w-80 bg-white border border-slate-100 rounded-xl shadow-xl p-3 z-50 transition-smooth animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="space-y-1">
                      {item.dropdown.map((subItem) => {
                        const Icon = subItem.icon;
                        return (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="flex items-start space-x-3 p-2.5 rounded-lg hover:bg-red-50/50 group/item transition-smooth"
                          >
                            <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 group-hover/item:bg-red-100/50 group-hover/item:text-[#b0261b] text-slate-500 transition-smooth">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-slate-800 group-hover/item:text-[#b0261b] transition-smooth">{subItem.name}</h4>
                              <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-normal">{subItem.desc}</p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Apply / Contact Action & Saraswati Logo */}
          <div className="hidden xl:flex items-center space-x-4">
            <a
              href="/careers/apply"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#b0261b] hover:bg-[#8f1e15] border border-transparent rounded-lg shadow-sm transition-smooth hover:scale-105"
            >
              Enroll Now
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center p-2 rounded-lg bg-slate-50 border border-slate-150 text-slate-600 hover:text-[#b0261b] transition-smooth"
              aria-label="Contact Desk"
            >
              <Phone className="w-4 h-4" />
            </a>
            <div className="h-12 border-l border-slate-200 pl-4 flex items-center">
              <img 
                src="https://www.ies.edu/images/ies_saraswati_logo.png" 
                alt="IES Saraswati Logo" 
                className="h-12 w-auto object-contain" 
              />
            </div>
          </div>

          {/* Mobile Menu Button & Saraswati Logo */}
          <div className="xl:hidden flex items-center space-x-2">
            <img 
              src="https://www.ies.edu/images/ies_saraswati_logo.png" 
              alt="IES Saraswati Logo" 
              className="h-8 w-auto object-contain mr-1" 
            />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 focus:outline-none transition-smooth"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="xl:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 max-h-[85vh] overflow-y-auto space-y-2 animate-in slide-in-from-top-4 duration-200">
          {navLinks.map((item) => (
            <div key={item.name} className="border-b border-slate-50 pb-2 last:border-0 last:pb-0">
              {item.dropdown ? (
                <div>
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className="flex justify-between items-center w-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-[#b0261b] transition-smooth"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === item.name && (
                    <div className="mt-1 pl-4 space-y-1.5">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center space-x-2.5 py-1.5 px-3 rounded-md text-xs font-medium text-slate-500 hover:text-[#b0261b] hover:bg-red-50/20"
                        >
                          <subItem.icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{subItem.name}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-[#b0261b] transition-smooth"
                >
                  {item.name}
                </a>
              )}
            </div>
          ))}
          <div className="pt-4 grid grid-cols-2 gap-3 px-3">
            <a
              href="/careers/apply"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#b0261b] rounded-lg text-center shadow-xs"
            >
              Enroll Now
            </a>
            <a
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-50 border border-slate-200 rounded-lg text-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}