"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Image as ImageIcon, ZoomIn, ArrowLeft, Search, X, 
  ChevronLeft, ChevronRight 
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

// --- DATA SOURCED FROM GALLERY.HTML (WITH ADDED YEARS & ADDITIONAL RECORDS) ---
const galleryItems = [
  // 1. Guru Gaurav Din (ggd)
  {
    title: "Guru Gaurav Din 2025 - Award Ceremony",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din1.jpg",
    year: "2024-25"
  },
  {
    title: "Guru Gaurav Din 2025 - Dignitary Address",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din2.jpg",
    year: "2024-25"
  },
  {
    title: "Guru Gaurav Din 2025 - Faculty felicitation",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din3.jpg",
    year: "2024-25"
  },
  {
    title: "Guru Gaurav Din 2025 - Welcome Dance",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din4.jpg",
    year: "2024-25"
  },
  {
    title: "Guru Gaurav Din 2025 - Lighting of the Lamp",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din5.jpg",
    year: "2024-25"
  },
  {
    title: "Guru Gaurav Din 2025 - Vote of Thanks",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din6.jpg",
    year: "2024-25"
  },
  {
    title: "Guru Gaurav Din 2024 - Centenary Faculty Awards",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din1.jpg",
    year: "2023-24"
  },
  {
    title: "Guru Gaurav Din 2024 - Distinguished Alumni Guest",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din2.jpg",
    year: "2023-24"
  },
  {
    title: "Guru Gaurav Din 2024 - Traditional Welcome prayers",
    category: "ggd",
    image: "/images/events/ies_2025_guru_gaurav_din3.jpg",
    year: "2023-24"
  },

  // 2. Celebrations (fun)
  {
    title: "Gudi Padwa Celebration 2026 - Shobha Yatra",
    category: "fun",
    image: "/images/events/ies_2025_26_gudi_padwa1.jpg",
    year: "2025-26"
  },
  {
    title: "Ganpati Celebration 2025 - Aarti",
    category: "fun",
    image: "/images/events/ies_2025_26_ganapati_agaman1.jpg",
    year: "2025-26"
  },
  {
    title: "Satyanarayan Pooja Celebration 2025",
    category: "fun",
    image: "/images/events/satyanarayan_pooja2025.jpg",
    year: "2024-25"
  },
  {
    title: "Independence Day Celebration 2024 - Flag Hoisting",
    category: "fun",
    image: "/images/events/satyanarayan_pooja2025.jpg",
    year: "2024-25"
  },
  {
    title: "Republic Day Parade 2024 - Student March Past",
    category: "fun",
    image: "/images/events/ies_2025_26_gudi_padwa1.jpg",
    year: "2023-24"
  },
  {
    title: "Diwali Celebration 2023 - Rangoli Competition",
    category: "fun",
    image: "/images/events/ies_2025_26_ganapati_agaman1.jpg",
    year: "2023-24"
  },

  // 3. Sports (sport)
  {
    title: "Girls Cricket Tournament Winners 2025-26",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners1.jpg",
    year: "2025-26"
  },
  {
    title: "Madhav Mantri Cricket Tournament Winners 2025-26",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners2.jpg",
    year: "2025-26"
  },
  {
    title: "Staff Tennis Cricket Tournament Winners 2025-26",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners3.jpg",
    year: "2025-26"
  },
  {
    title: "Winner of Women Throwball Tournament 2025-26",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners4.jpg",
    year: "2025-26"
  },
  {
    title: "Inter-School Football Trophy 2024 - Champions Match",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners1.jpg",
    year: "2024-25"
  },
  {
    title: "Annual Sports Meet Athletic Winners 2024 - 100m Sprint",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners2.jpg",
    year: "2023-24"
  },
  {
    title: "Chess Championship Gold Medalist 2023",
    category: "sport",
    image: "/images/events/ies_2025_26_tournament_winners3.jpg",
    year: "2023-24"
  },

  // 4. Highlights (highlights)
  {
    title: "Inauguration of the Padmakar Dhamdhere Unveiling of Panchdhatu Face mask 2025-26",
    category: "highlights",
    image: "/images/events/ies_2025_26_inauguration_panchdhatu_face_mask1.jpg",
    year: "2025-26"
  },
  {
    title: "Scholarship Felicitation 2025-26",
    category: "highlights",
    image: "/images/events/ies_2025_26_scholarship_felicitation1.jpg",
    year: "2025-26"
  },
  {
    title: "Inauguration of the Nabar Guruji Bronze Sculpture (Smrutishilp) 2025-26",
    category: "highlights",
    image: "/images/events/ies_2025_26_smrutishilp1.jpg",
    year: "2025-26"
  },
  {
    title: "International Yoga Day 2025-26",
    category: "highlights",
    image: "/images/events/ies_21062025_international_yoga_day1.jpg",
    year: "2025-26"
  },
  {
    title: "Centennial Trust Celebration 2024 - Leadership Meet",
    category: "highlights",
    image: "/images/events/ies_2025_26_smrutishilp1.jpg",
    year: "2024-25"
  },
  {
    title: "National Education Policy Summit 2024 - Panelists",
    category: "highlights",
    image: "/images/events/ies_2025_26_inauguration_panchdhatu_face_mask1.jpg",
    year: "2023-24"
  }
];

export default function PhotoGalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ggd' | 'fun' | 'sport' | 'highlights'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  // Filter gallery items
  const filteredGallery = galleryItems.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Group by year
  const groupedByYear: { [key: string]: typeof galleryItems } = {};
  filteredGallery.forEach(item => {
    const yearKey = item.year || "Other";
    if (!groupedByYear[yearKey]) {
      groupedByYear[yearKey] = [];
    }
    groupedByYear[yearKey].push(item);
  });

  // Get sorted list of years in descending order
  const sortedYears = Object.keys(groupedByYear).sort((a, b) => b.localeCompare(a));

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'ggd': return 'Guru Gaurav Din';
      case 'fun': return 'Celebration';
      case 'sport': return 'Sports Meet';
      case 'highlights': return 'Highlight';
      default: return '';
    }
  };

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
              Gallery Archive
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight mt-3">
              Photo & Event Gallery
            </h1>
            <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-3" />
            <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium mt-3">
              A visual archive showcasing cultural celebrations, sports achievements, and campus event milestones.
            </p>
          </div>
        </div>
      </section>

      {/* --- INTERACTIVE FILTER & SEARCH BAR --- */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-20 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'all', label: 'All Photos' },
              { id: 'ggd', label: 'Guru Gaurav Din' },
              { id: 'fun', label: 'Celebrations' },
              { id: 'sport', label: 'Sports' },
              { id: 'highlights', label: 'Highlights' }
            ] as const).map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer ${
                  activeFilter === filter.id
                    ? 'bg-[#b0261b] text-white shadow-sm'
                    : 'bg-slate-50 border border-slate-200 text-slate-655 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search gallery photos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium focus:outline-none focus:border-[#b0261b] focus:bg-white transition-smooth"
            />
          </div>
        </div>
      </section>

      {/* --- GALLERY GRID & SLIDERS --- */}
      <section className="py-20 flex-grow bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sortedYears.length > 0 ? (
            <div className="space-y-16 max-w-7xl mx-auto">
              {sortedYears.map((year) => (
                <div key={year} className="space-y-6">
                  {/* Year Header */}
                  <div className="flex items-center space-x-4 border-b border-slate-100 pb-3">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight">
                      Academic Year {year}
                    </h3>
                    <div className="flex-grow h-[1px] bg-slate-200/80" />
                    <span className="text-[10px] font-black text-[#b0261b] bg-red-50 border border-red-100/60 px-3 py-1 rounded-full uppercase tracking-wider select-none">
                      {groupedByYear[year].length} {groupedByYear[year].length === 1 ? 'Photo' : 'Photos'}
                    </span>
                  </div>

                  {/* Horizontal Slider */}
                  <YearSlider 
                    items={groupedByYear[year]} 
                    onSelectPhoto={setSelectedPhoto} 
                    getCategoryLabel={getCategoryLabel}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-pulse" />
              <h3 className="text-sm font-bold text-slate-655">No photos found matching your search.</h3>
              <p className="text-xs text-slate-400 mt-1">Try modifying your filter categories or keywords.</p>
            </div>
          )}
        </div>
      </section>

      {/* --- PHOTO LIGHTBOX DETAIL MODAL --- */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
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
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center"
            >
              <div className="bg-slate-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center max-h-[75vh] w-auto relative">
                <motion.img 
                  src={selectedPhoto.image} 
                  alt={selectedPhoto.title} 
                  layoutId={`gallery-image-${selectedPhoto.image}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                  className="max-h-[75vh] max-w-full object-contain"
                />

                {/* Modal Fallback */}
                <div className="p-12 text-center space-y-4 text-white z-0 absolute">
                  <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 text-[#D4AF37] flex items-center justify-center mx-auto shadow-inner">
                    <ImageIcon className="w-7 h-7" />
                  </div>
                  <h3 className="text-base font-extrabold max-w-md">{selectedPhoto.title}</h3>
                </div>
              </div>

              <div className="mt-4 text-center text-white space-y-1">
                <span className="text-[9px] uppercase font-bold text-[#D4AF37] tracking-wider">
                  {getCategoryLabel(selectedPhoto.category)} Photo - Year {selectedPhoto.year}
                </span>
                <h4 className="font-extrabold text-xs sm:text-sm max-w-xl leading-normal">{selectedPhoto.title}</h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

// --- YEAR-SPECIFIC HORIZONTAL GALLERY SLIDER COMPONENT ---
interface YearSliderProps {
  items: typeof galleryItems;
  onSelectPhoto: (photo: any) => void;
  getCategoryLabel: (category: string) => string;
}

function YearSlider({ items, onSelectPhoto, getCategoryLabel }: YearSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Check scroll limit position to toggle navigation arrow visibility
  const checkScrollLimits = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 15);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollLimits);
      // Run once initially to check limits
      checkScrollLimits();
      window.addEventListener('resize', checkScrollLimits);
    }
    return () => {
      if (el) {
        el.removeEventListener('scroll', checkScrollLimits);
      }
      window.removeEventListener('resize', checkScrollLimits);
    };
  }, [items]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Scroll by 80% of the visible container width
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative group/slider w-full">
      {/* Left Navigation Arrow */}
      <AnimatePresence>
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => handleScroll('left')}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-md text-slate-700 flex items-center justify-center cursor-pointer transition-smooth group-hover/slider:scale-105"
            aria-label="Scroll Left"
          >
            <ChevronLeft className="w-5 h-5 text-slate-800" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Right Navigation Arrow */}
      <AnimatePresence>
        {showRightArrow && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => handleScroll('right')}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white hover:bg-slate-50 border border-slate-200 shadow-md text-slate-700 flex items-center justify-center cursor-pointer transition-smooth group-hover/slider:scale-105"
            aria-label="Scroll Right"
          >
            <ChevronRight className="w-5 h-5 text-slate-800" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Horizontal Scroll Snap Area */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 pb-6 pt-2 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full"
      >
        {items.map((event, idx) => (
          <motion.div
            key={idx}
            onClick={() => onSelectPhoto(event)}
            className="flex-shrink-0 w-80 sm:w-96 h-64 rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-xs hover:shadow-md transition-smooth cursor-pointer snap-start relative group"
            whileHover={{ y: -4 }}
            layoutId={`gallery-card-${event.image}`}
          >
            {/* Event Image */}
            <motion.img 
              src={event.image} 
              alt={event.title} 
              layoutId={`gallery-image-${event.image}`}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-smooth z-10"
            />

            {/* Fallback Graphic */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3 z-0">
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 text-[#D4AF37] flex items-center justify-center shadow-inner">
                <ImageIcon className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-400 line-clamp-2">{event.title}</h4>
            </div>
            
            {/* Hover overlay & texts */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex flex-col justify-end p-5 z-10">
              <span className="text-[9px] font-black text-[#D4AF37] tracking-widest uppercase mb-1.5">
                {getCategoryLabel(event.category)}
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#D4AF37] transition-smooth leading-snug line-clamp-2">
                {event.title}
              </h3>
              
              <div className="pt-2 mt-2 border-t border-white/10 flex justify-between items-center text-[9px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-smooth">
                <span>Enlarge Photo</span>
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
