"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, ArrowLeft, Search } from 'lucide-react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

// --- DATA SOURCED FROM MAGAZINES.HTML ---
const magazinesList = [
  {
    title: "Anvesha 2025 Vol.17 No.1",
    image: "/img/anvesha_2025_vol17_no1.jpg",
    pdfUrl: "/data/anvesha_2025_vol17_no1.pdf",
    category: "Research Journal",
    desc: "IES Research Journal focusing on educational innovations, methodology, and technology trends."
  },
  {
    title: "Anvesha 2025 Vol.17 No.2",
    image: "/img/anvesha_2025_vol17_no2.jpg",
    pdfUrl: "/data/anvesha_2025_vol17_no2.pdf",
    category: "Research Journal",
    desc: "IES Research Journal exploring classroom adaptations, teacher guides, and administrative practices."
  },
  {
    title: "L'esprit 2025",
    image: "/img/lesprit2025.jpg",
    pdfUrl: "/data/lesprit2025.pdf",
    category: "College Magazine",
    desc: "Annual commemorative student magazine showcasing essays, visual art, and campus achievements."
  },
  {
    title: "आदर्श गुरुकुल 2025-26",
    image: "/img/aadarsh_gurukul_26012026.jpg",
    pdfUrl: "/data/aadarsh_gurukul_26012026.pdf",
    category: "School Magazine",
    desc: "Official school souvenir highlighting traditional values, local achievements, and student poetry."
  },
  {
    title: "आदर्श गुरुकुल 2025-26",
    image: "/img/aadarsh_gurukul_2025_26.jpg",
    pdfUrl: "/data/aadarsh_gurukul_2025_26.pdf",
    category: "School Magazine",
    desc: "Annual Marathi edition celebrating school cultural meets, awards lists, and sports results."
  },
  {
    title: "आदर्श गुरुकुल 2024-25",
    image: "/img/aadarsh_gurukul2_2024.jpg",
    pdfUrl: "/data/aadarsh_gurukul2_2024.pdf",
    category: "School Magazine",
    desc: "Previous edition capturing the trust's academic timeline milestones and educational success."
  },
  {
    title: "L'esprit 2024",
    image: "/img/lesprit2024.jpg",
    pdfUrl: "/data/lesprit2024.pdf",
    category: "College Magazine",
    desc: "Annual publication of IES colleges featuring research posters, alumni success, and student reviews."
  },
  {
    title: "Anvesha 2024",
    image: "/img/anvesha2024.jpg",
    pdfUrl: "/data/anvesha_vol16_no1_2024.pdf",
    category: "Research Journal",
    desc: "Centennial journal volume outlining initial strategies for NEP 2020 integration and active tech labs."
  }
];

export default function MagazinePage() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Research Journal' | 'School Magazine' | 'College Magazine'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMagazines = magazinesList.filter(mag => {
    const matchesFilter = activeFilter === 'All' || mag.category === activeFilter;
    const matchesSearch = mag.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          mag.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          mag.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Link 
            href="/" 
            className="inline-flex items-center text-xs font-bold text-[#D4AF37] hover:text-white transition-smooth bg-[#D4AF37]/10 hover:bg-[#b0261b]/20 px-3 py-1.5 rounded-lg border border-[#D4AF37]/30"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Home
          </Link>
          <div className="text-center pt-2">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
              Publications Library
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight mt-3">
              Magazines & Research Journals
            </h1>
            <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-3" />
            <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium mt-3">
              Access digital formats of the official Indian Education Society research journals, annual student souvenirs, and college magazines.
            </p>
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE FILTER & SEARCH BAR --- */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-20 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {(['All', 'Research Journal', 'School Magazine', 'College Magazine'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#b0261b] text-white shadow-sm'
                    : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {filter === 'All' ? 'All Publications' : filter + 's'}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search journals & magazines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium focus:outline-none focus:border-[#b0261b] focus:bg-white transition-smooth"
            />
          </div>
        </div>
      </section>

      {/* --- PUBLICATIONS GRID --- */}
      <section className="py-20 flex-grow bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredMagazines.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {filteredMagazines.map((mag, idx) => (
                <motion.div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-smooth hover:border-[#b0261b]/35 group flex flex-col justify-between"
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  {/* Book Cover Image with Fallback */}
                  <div className="relative aspect-[3/4] bg-slate-950 overflow-hidden flex items-center justify-center border-b border-slate-200">
                    <img
                      src={mag.image}
                      alt={mag.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                      className="absolute inset-0 w-full h-full object-cover transition-smooth group-hover:scale-105 z-10"
                    />
                    
                    {/* Fallback Cover */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3" style={{ zIndex: 0 }}>
                      <div className="w-14 h-18 bg-[#b0261b]/10 text-[#b0261b] rounded-xl flex flex-col items-center justify-center border border-[#b0261b]/20 shadow-inner">
                        <BookOpen className="w-6 h-6" />
                        <span className="text-[7px] uppercase font-black tracking-wider mt-1">VOL</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-black uppercase text-[#D4AF37] tracking-widest">{mag.category}</span>
                        <h3 className="font-extrabold text-white text-xs sm:text-sm mt-1 leading-snug">{mag.title}</h3>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center z-10 backdrop-blur-xs">
                      <a
                        href={mag.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-[#b0261b] text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-smooth duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Action */}
                  <div className="p-5 space-y-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-1">
                      <span className="text-[9px] font-extrabold uppercase text-[#b0261b] tracking-wider">{mag.category}</span>
                      <h3 className="font-bold text-slate-800 text-xs sm:text-sm leading-snug line-clamp-2">{mag.title}</h3>
                      <p className="text-[10px] text-slate-500 font-semibold line-clamp-2 pt-1">{mag.desc}</p>
                    </div>
                    
                    <div className="pt-2 border-t border-slate-200">
                      <a
                        href={mag.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 bg-white hover:bg-[#b0261b]/10 border border-slate-200 hover:border-[#b0261b]/35 text-[#b0261b] text-[10px] font-black uppercase tracking-wider rounded-xl transition-smooth flex items-center justify-center gap-1.5"
                      >
                        Click to View
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-pulse" />
              <h3 className="text-sm font-bold text-slate-650">No magazines found matching your search.</h3>
              <p className="text-xs text-slate-400 mt-1">Try modifying your filter categories or keywords.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
