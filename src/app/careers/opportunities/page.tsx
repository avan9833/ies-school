"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, Search, ArrowLeft, X, Image as ImageIcon, FileText 
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

// --- DATA SOURCED FROM OPPORTUNITIES.HTML ---
const opportunitiesList = [
  {
    id: 1,
    title: "Catering Contractors",
    image: "/images/events/ies_05032026_catering_contractors.jpg",
    category: "Contractors"
  },
  {
    id: 2,
    title: "Decorator Contractors",
    image: "/images/events/ies_05032026_decorator_contractors.jpg",
    category: "Contractors"
  },
  {
    id: 3,
    title: "Event & Estate Manager",
    image: "/images/events/ies_05032026_event_estate_manager.jpg",
    category: "Management"
  },
  {
    id: 4,
    title: "Engineer Vacancies",
    image: "/images/events/ies_05022026_engineer_ads01.jpg",
    category: "Engineering"
  },
  {
    id: 5,
    title: "General Opportunity",
    image: "/images/events/ies_25092025_opportunity1.jpg",
    category: "General"
  },
  {
    id: 6,
    title: "Legal Consultant",
    image: "/images/events/ies_04042025_legal_consultant1.jpg",
    category: "Consultant"
  },
  {
    id: 7,
    title: "Clerk Recruitment",
    image: "/images/events/ies_09122024_clerk_ads1.jpg",
    category: "Administration"
  }
];

export default function OpportunitiesPage() {
  const [selectedItem, setSelectedItem] = useState<typeof opportunitiesList[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Contractors' | 'Management' | 'Engineering' | 'Consultant' | 'Administration' | 'General'>('All');
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const [modalImageError, setModalImageError] = useState(false);

  const filteredOpportunities = opportunitiesList.filter(item => {
    const matchesFilter = activeFilter === 'All' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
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
              Recruitment Desk
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight mt-3">
              Careers & Opportunities
            </h1>
            <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-3" />
            <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium mt-3">
              Explore active job openings, consultancy positions, and contractor tender advertisements issued by Indian Education Society.
            </p>
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE FILTER & SEARCH BAR --- */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-20 z-45 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {(['All', 'Contractors', 'Management', 'Engineering', 'Consultant', 'Administration', 'General'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#b0261b] text-white shadow-sm'
                    : 'bg-slate-50 border border-slate-200 text-slate-655 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search vacancies & tenders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium focus:outline-none focus:border-[#b0261b] focus:bg-white transition-smooth"
            />
          </div>
        </div>
      </section>

      {/* --- VACANCIES GRID --- */}
      <section className="py-20 flex-grow bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredOpportunities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {filteredOpportunities.map((item) => (
                <motion.div
                  key={item.id}
                  onClick={() => {
                    setSelectedItem(item);
                    setModalImageError(false);
                  }}
                  className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-smooth hover:border-[#b0261b]/35 group cursor-pointer"
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative aspect-[3/4] bg-slate-100 overflow-hidden flex items-center justify-center border-b border-slate-200 p-4">
                    {!imageErrors[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        onError={() => {
                          setImageErrors(prev => ({ ...prev, [item.id]: true }));
                        }}
                        className="w-full h-full object-contain transition-smooth group-hover:scale-102 bg-white shadow-sm border border-slate-200 rounded-lg"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4 bg-slate-900 text-white">
                        <div className="w-16 h-16 rounded-full bg-slate-800 text-[#D4AF37] flex items-center justify-center border border-slate-700 shadow-inner">
                          <Briefcase className="w-8 h-8" />
                        </div>
                        <div>
                          <span className="text-[10px] font-black uppercase text-[#D4AF37] tracking-widest">{item.category}</span>
                          <h3 className="font-extrabold text-white text-sm sm:text-base mt-1.5 leading-snug">{item.title}</h3>
                        </div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[9px] bg-white/5 border border-white/10 text-slate-400 font-bold uppercase tracking-wider">
                          View Posting
                        </span>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center z-10 backdrop-blur-xs">
                      <div className="w-12 h-12 rounded-full bg-[#b0261b] text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-smooth duration-300">
                        <Search className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex justify-between items-center bg-white">
                    <div>
                      <span className="text-[9px] font-extrabold uppercase text-[#b0261b] tracking-wider">{item.category}</span>
                      <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm mt-0.5 leading-tight">{item.title}</h3>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-150 text-slate-450 group-hover:text-[#b0261b] transition-smooth">
                      <FileText className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-pulse" />
              <h3 className="text-sm font-bold text-slate-655">No postings found matching your search.</h3>
              <p className="text-xs text-slate-400 mt-1">Try modifying your filter categories or keywords.</p>
            </div>
          )}
        </div>
      </section>

      {/* --- LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-smooth border border-white/10 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
            >
              <div className="bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center max-h-[75vh] w-auto relative">
                {!modalImageError ? (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    onError={() => setModalImageError(true)}
                    className="max-h-[75vh] max-w-full object-contain"
                  />
                ) : (
                  <div className="p-12 text-center space-y-6 max-w-md bg-slate-900 flex flex-col items-center justify-center absolute inset-0">
                    <div className="w-20 h-20 rounded-full bg-slate-800 text-[#D4AF37] flex items-center justify-center mx-auto border border-slate-700 shadow-inner">
                      <ImageIcon className="w-10 h-10" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-black uppercase text-[#D4AF37] tracking-widest">{selectedItem.category}</span>
                      <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">{selectedItem.title}</h3>
                      <p className="text-xs text-slate-400 font-medium">
                        Official announcement document advertisement published by IES Administration.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 text-center text-white space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider">{selectedItem.category} Flyer</span>
                <h4 className="font-extrabold text-sm sm:text-base">{selectedItem.title}</h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
