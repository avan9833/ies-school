"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Volume2, VolumeX, 
  ExternalLink, GraduationCap, Building2, School,
  ArrowRight, FileText
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface Slide {
  type: 'image' | 'video';
  url: string;
  alt: string;
}

export default function IESHomepage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const slides: Slide[] = [
    { type: 'image', url: 'https://www.ies.edu/images/slider02.jpg', alt: 'IES Annual Gathering' },
    { type: 'video', url: 'https://www.ies.edu/images/ies_functions_29122025_guru_gavrav_din.mp4', alt: 'Guru Gaurav Din Celebrations' },
    { type: 'image', url: 'https://www.ies.edu/images/updation20_15052026_slide1.jpg', alt: 'IES Achievements Board' },
    { type: 'image', url: 'https://www.ies.edu/images/updation20_15052026_slide2.jpg', alt: 'Student Accolades' },
    { type: 'image', url: 'https://www.ies.edu/images/updation20_15052026_slide3.jpg', alt: 'IES Campus Events' },
    { type: 'image', url: 'https://www.ies.edu/images/updation20_15052026_slide4.jpg', alt: 'Sports Championships' },
    { type: 'image', url: 'https://www.ies.edu/images/updation20_15052026_slide5.jpg', alt: 'Classroom Highlights' },
    { type: 'image', url: 'https://www.ies.edu/images/updation12_15102025_slide2.jpg', alt: 'Excellence Board' },
    { type: 'image', url: 'https://www.ies.edu/images/updation10_07102025_slide2.jpg', alt: 'Academic Top Performers' },
    { type: 'image', url: 'https://www.ies.edu/images/updation10_07102025_slide3.jpg', alt: 'Trustee Board Announcement' },
    { type: 'image', url: 'https://www.ies.edu/images/updation10_07102025_slide4.jpg', alt: 'Co-curricular Excellence' },
    { type: 'image', url: 'https://www.ies.edu/images/slide1.jpg', alt: 'Value Addition Through Education' }
  ];

  // Auto transition for slides
  useEffect(() => {
    // If current slide is a video, let it play longer or handle slide end
    const isVideo = slides[currentSlide].type === 'video';
    const intervalTime = isVideo ? 15000 : 5000;

    const timer = setInterval(() => {
      handleNext();
    }, intervalTime);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted;
      setIsVideoMuted(!isVideoMuted);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-grow pt-20">
        
        {/* --- CAROUSEL SLIDESHOW SECTION --- */}
        <section className="relative w-full h-[240px] sm:h-[350px] md:h-[480px] lg:h-[550px] xl:h-[600px] bg-slate-950 overflow-hidden shadow-inner group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 w-full h-full"
            >
              {slides[currentSlide].type === 'video' ? (
                <div className="relative w-full h-full">
                  <video
                    ref={videoRef}
                    src={slides[currentSlide].url}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted={isVideoMuted}
                    loop
                    playsInline
                    preload="auto"
                  />
                  {/* Mute/Unmute Overlay Control */}
                  <button
                    onClick={toggleMute}
                    className="absolute bottom-6 right-6 z-30 p-3 bg-black/60 hover:bg-[#b0261b] text-white rounded-full backdrop-blur-md transition-smooth border border-white/10 hover:scale-105 shadow-md flex items-center justify-center"
                    aria-label={isVideoMuted ? "Unmute video" : "Mute video"}
                  >
                    {isVideoMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 animate-bounce" />}
                  </button>
                </div>
              ) : (
                <img
                  src={slides[currentSlide].url}
                  alt={slides[currentSlide].alt}
                  className="w-full h-full object-cover select-none"
                  draggable={false}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Carousel Left/Right Control Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/35 hover:bg-[#b0261b] text-white/80 hover:text-white backdrop-blur-sm border border-white/5 opacity-0 group-hover:opacity-100 transition-smooth scale-95 group-hover:scale-100 shadow-lg cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/35 hover:bg-[#b0261b] text-white/80 hover:text-white backdrop-blur-sm border border-white/5 opacity-0 group-hover:opacity-100 transition-smooth scale-95 group-hover:scale-100 shadow-lg cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Slide Indicator Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-xs">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-smooth border border-white/10 ${
                  currentSlide === index ? 'bg-[#b0261b] w-6' : 'bg-white/40 hover:bg-white/70 w-2.5'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Linear bottom gradient highlight */}
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
        </section>

        {/* --- NOTICE TICKER BANNER SECTION --- */}
        <section className="bg-white border-b border-slate-200 py-3 relative z-30 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden shadow-xs pr-4">
              {/* Notice Badge */}
              <div className="bg-[#b0261b] text-white font-extrabold uppercase tracking-wider text-xs px-5 py-2.5 shrink-0 shadow-md rounded-l-xl select-none flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span>Notice</span>
              </div>
              
              {/* Sliding News Feed */}
              <div className="w-full overflow-hidden text-xs md:text-sm font-semibold text-slate-700 select-none">
                {React.createElement(
                  'marquee',
                  {
                    behavior: 'scroll',
                    direction: 'left',
                    scrollamount: '5',
                    onMouseOver: (e: React.MouseEvent<HTMLElement>) => (e.currentTarget as any).stop(),
                    onMouseOut: (e: React.MouseEvent<HTMLElement>) => (e.currentTarget as any).start(),
                    className: 'flex items-center space-x-4',
                  },
                  <span className="inline-flex items-center py-1">
                    <a 
                      href="https://www.ies.edu/data/ies_06112025_cf_workshop_2025_26.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-[#b0261b] transition-smooth border-b border-dashed border-slate-400 hover:border-[#b0261b] pb-0.5 inline-flex items-center"
                    >
                      <FileText className="w-3.5 h-3.5 mr-1 text-[#b0261b]" />
                      Createch Fusion Workshop 2025-26
                    </a>
                    <span className="mx-6 text-slate-300">|</span>
                    <a 
                      href="https://www.ies.edu/data/ies_25092025_opportunity_executive_placement.pdf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-[#b0261b] transition-smooth border-b border-dashed border-slate-400 hover:border-[#b0261b] pb-0.5 inline-flex items-center"
                    >
                      <FileText className="w-3.5 h-3.5 mr-1 text-[#b0261b]" />
                      Opportunity Executive Placement
                    </a>
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* --- CAMPUS EXPLORER CARDS GRID SECTION --- */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Heading */}
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50/80 border border-red-100/60 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Campus Information
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Campus Directory
            </h2>
            <div className="w-16 h-1 bg-[#b0261b] mx-auto rounded-full" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "IES State Board Schools",
                image: "https://www.ies.edu/img/state_board1.jpg",
                desc: "Discover our secondary and primary schools offering standard local state curriculum across multiple regional branches.",
                icon: School,
              },
              {
                title: "IES ICSE Board Schools",
                image: "https://www.ies.edu/img/icse_board.jpg",
                desc: "Explore schools delivering nationally-affiliated ICSE curriculum focused on high academic proficiency and child development.",
                icon: GraduationCap,
              },
              {
                title: "IES Colleges/Institute",
                image: "https://www.ies.edu/img/college_institute.jpg",
                desc: "Examine professional academies, architecture divisions, and colleges under the IES higher education wing.",
                icon: Building2,
              }
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-smooth hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  <div>
                    {/* Card Image Wrapper */}
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-smooth z-10" />
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-smooth select-none"
                        loading="lazy"
                      />
                      {/* Hover Floating Icon */}
                      <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-[#b0261b] border border-white/20">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Card Text Content */}
                    <div className="p-6 sm:p-8 space-y-3">
                      <h3 className="text-xl font-bold text-slate-800 group-hover:text-[#b0261b] transition-smooth">
                        {card.title}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>

                  {/* Card Button footer */}
                  <div className="p-6 sm:px-8 sm:pb-8 pt-0">
                    <a
                      href="/campus"
                      className="w-full inline-flex items-center justify-center py-3 bg-slate-50 border border-slate-200 text-slate-700 hover:text-white hover:bg-[#b0261b] hover:border-transparent font-bold text-xs uppercase tracking-wider rounded-xl transition-smooth shadow-2xs group/btn"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover/btn:translate-x-1" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}