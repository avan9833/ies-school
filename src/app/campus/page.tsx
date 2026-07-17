"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { School, GraduationCap, Building2, MapPin, ExternalLink } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

interface SchoolLink {
  label: string;
  url: string;
}

interface Campus {
  title: string;
  image: string;
  links: SchoolLink[];
  detailPage?: string;
}

const stateBoardCampuses: Campus[] = [
  {
    title: "IES Raja Shivaji Vidyasankul, Dadar (E)",
    image: "https://www.ies.edu/images/campus/ies_rsv.jpg",
    detailPage: "/campus/dadar-east",
    links: [
      { label: "IES KG & Balodyan", url: "/campus/dadar-east/schools/kg-balodyan" },
      { label: "IES Padamakar Dhamdhere Eng. Med. Pri.", url: "/campus/dadar-east/schools/dhamdhere-primary" },
      { label: "IES Patkar Guruji Vidyalaya Mar. Pri", url: "/campus/dadar-east/schools/patkar-primary" },
      { label: "IES V N Sule Guruji", url: "/campus/dadar-east/schools/vnsule" },
      { label: "IES Raja Shivaji vidyalaya Mar. Sec.", url: "/campus/dadar-east/schools/raja-shivaji" },
      { label: "IES Digambar Patkar Vidyalaya Mar. Sec.", url: "/campus/dadar-east/schools/digambar-patkar" }
    ]
  },
  {
    title: "IES Ash Lane Campus, Dadar (W)",
    image: "https://www.ies.edu/images/campus/modern.jpg",
    links: [
      { label: "IES Ashlane Eng. KG", url: "https://www.ies.edu/ashlanekg/" },
      { label: "IES Ashlane Eng. Pri.", url: "https://www.ies.edu/ashlaneprimary/" },
      { label: "IES Modern English School Secondary", url: "https://www.ies.edu/modern/" }
    ]
  },
  {
    title: "IES New English School Campus, Bandra (E)",
    image: "https://www.ies.edu/images/campus/nes.jpg",
    links: [
      { label: "IES NES Eng. KG", url: "https://www.ies.edu/nes/" },
      { label: "IES NES Eng. Pri.", url: "https://www.ies.edu/nes/" },
      { label: "IES Harne Guruji Vidyalaya", url: "https://www.ies.edu/ies_harne_guruji.html" },
      { label: "IES New English Secondary School", url: "https://www.ies.edu/nes/" }
    ]
  },
  {
    title: "IES Charkop Campus",
    image: "https://www.ies.edu/images/campus/charkop.jpg",
    links: [
      { label: "IES Charkop Eng. KG", url: "https://www.ies.edu/charkop/" },
      { label: "IES Charkop Eng. Pri.", url: "https://www.ies.edu/charkop/" },
      { label: "IES Charkop Mar. Pri.", url: "https://www.ies.edu/ies_mar_pri_charkop.html" },
      { label: "IES Charkop Eng. Sec.", url: "https://www.ies.edu/charkop/" },
      { label: "IES Charkop Mar. Sec.", url: "https://www.ies.edu/ies_mar_sec_charkop.html" }
    ]
  },
  {
    title: "IES Marol Bamandaya Campus",
    image: "https://www.ies.edu/images/campus/marol.jpg",
    links: [
      { label: "IES Marol Eng. KG", url: "https://www.ies.edu/marolkgprimary/" },
      { label: "IES Marol Eng. Pri.", url: "https://www.ies.edu/marolkgprimary/" },
      { label: "IES Marol Mar. Pri.", url: "https://www.ies.edu/ies_mar_pri_marol.html" }
    ]
  },
  {
    title: "IES Marol JVLR Campus",
    image: "https://www.ies.edu/images/campus/marol_1.jpg",
    links: [
      { label: "IES Marol Eng. Sec.", url: "https://www.ies.edu/marolsecondary/" },
      { label: "IES Marol Mar. Sec.", url: "https://www.ies.edu/ies_mar_sec_marol.html" }
    ]
  },
  {
    title: "IES Mulund Campus",
    image: "https://www.ies.edu/images/campus/mulund.jpg",
    links: [
      { label: "IES Mulund KG", url: "https://www.ies.edu/mulund/" },
      { label: "IES Mulund Eng. Pri.", url: "https://www.ies.edu/mulund/" },
      { label: "IES Mulund Mar. Pri.", url: "https://www.ies.edu/ies_mar_pri_mulund.html" },
      { label: "IES Mulund Eng. Sec.", url: "https://www.ies.edu/mulund/" },
      { label: "IES Mulund Mar. Sec.", url: "https://www.ies.edu/mulund/" }
    ]
  },
  {
    title: "IES Bhandup Campus",
    image: "https://www.ies.edu/images/campus/bhandup.jpg",
    links: [
      { label: "IES Bhandup Eng. KG", url: "https://www.ies.edu/bhandupkg/" },
      { label: "IES Bhandup Eng. Pri.", url: "https://www.ies.edu/bhandupprimary/" },
      { label: "IES Bhandup Mar. Pri.", url: "https://www.ies.edu/ies_mar_pri_bhandup.html" },
      { label: "IES Bhandup Eng. Sec.", url: "https://www.ies.edu/bhandupsecondary/" },
      { label: "IES Bhandup Mar. Sec.", url: "https://www.ies.edu/ies_mar_sec_bhandup.html" }
    ]
  },
  {
    title: "IES Katrap Campus",
    image: "https://www.ies.edu/images/campus/katrap.jpg",
    links: [
      { label: "IES Katrap KG", url: "https://www.ies.edu/katrap/" },
      { label: "IES Katrap Eng. Pri.", url: "https://www.ies.edu/katrap/" },
      { label: "IES Katrap Mar. Pri.", url: "https://www.ies.edu/ies_mar_pri_katrap.html" },
      { label: "IES Katrap Eng. Sec.", url: "https://www.ies.edu/katrap/" },
      { label: "IES Katrap Mar. Sec.", url: "https://www.ies.edu/ies_mar_sec_katrap.html" }
    ]
  },
  {
    title: "IES Manjarli Campus",
    image: "https://www.ies.edu/images/campus/manjarli.jpg",
    links: [
      { label: "IES Manjarli Vidyamandir Eng. KG", url: "https://www.ies.edu/manjarli/" },
      { label: "IES Manjarli Vidyamandir Eng. Pri.", url: "https://www.ies.edu/manjarli/" }
    ]
  },
  {
    title: "IES Chandrakant Patkar Vidyalaya (CPV) Campus, Dombivli",
    image: "https://www.ies.edu/images/campus/cpv.jpg",
    links: [
      { label: "IES C.P.V. KG", url: "https://www.ies.edu/cpv/" },
      { label: "IES C.P.V. Eng. Pri.", url: "https://www.ies.edu/cpv/" },
      { label: "IES C.P.V. Mar. Pri.", url: "https://www.ies.edu/ies_mar_pri_cpv.html" },
      { label: "IES C.P.V. Eng. Sec.", url: "https://www.ies.edu/cpv/" },
      { label: "IES C.P.V. Mar. Sec.", url: "https://www.ies.edu/cpv/" }
    ]
  },
  {
    title: "IES Navi Mumbai Campus - I",
    image: "https://www.ies.edu/images/campus/vashi.jpg",
    links: [
      { label: "IES Navi Mumbai KG", url: "https://www.ies.edu/vashi/" },
      { label: "IES Navi Mumbai High School", url: "https://www.ies.edu/vashi/" }
    ]
  },
  {
    title: "IES Navi Mumbai Campus - II",
    image: "https://www.ies.edu/images/campus/vashi2.jpg",
    links: [
      { label: "IES Navi Mumbai Primary School", url: "https://www.ies.edu/vashi/" }
    ]
  },
  {
    title: "IES Titwala Campus",
    image: "https://www.ies.edu/images/campus/gnv_titwala.jpg",
    links: [
      { label: "IES Ganesh Nagar Vidyalaya Titwala Eng. KG", url: "https://www.ies.edu/titwala/" },
      { label: "IES Ganesh Nagar Vidyalaya Titwala Eng. Pri.", url: "https://www.ies.edu/titwala/" },
      { label: "IES Ganesh Nagar Vidyalaya Titwala Eng. Sec.", url: "https://www.ies.edu/titwala/" }
    ]
  },
  {
    title: "IES Vijaydurg Campus",
    image: "https://www.ies.edu/images/campus/vijaydurg.jpg",
    links: [
      { label: "IES Madhyamik Vidaylaya Vijaydurg Mar. Sec.", url: "https://www.ies.edu/ies_mar_sec_vijaydurga.html" }
    ]
  },
  {
    title: "IES Varsoli Campus",
    image: "https://www.ies.edu/images/campus/varsoli.jpg",
    links: [
      { label: "IES Varsoli KG", url: "https://www.ies.edu/varsoli/" },
      { label: "IES Varsoli Eng. Pri.", url: "https://www.ies.edu/varsoli/" },
      { label: "IES Varsoli Mar. Pri.", url: "https://www.ies.edu/varsoli/" },
      { label: "IES Varsoli Eng. Sec.", url: "https://www.ies.edu/varsoli/" },
      { label: "IES Varsoli Mar. Sec.", url: "https://www.ies.edu/varsoli/" }
    ]
  }
];

const icseBoardCampuses: Campus[] = [
  {
    title: "IES ORION",
    image: "https://www.ies.edu/images/campus/orion.jpg",
    links: [
      { label: "Click Here", url: "https://www.ies.edu/orion/" }
    ]
  },
  {
    title: "IES's Manik Vidyamandir",
    image: "https://www.ies.edu/images/campus/mvm.jpg",
    links: [
      { label: "Click Here", url: "https://www.ies.edu/mvm/" }
    ]
  }
];

const collegesCampuses: Campus[] = [
  {
    title: "IES JUNIOR COLLEGE",
    image: "https://www.ies.edu/images/campus/jr_college.jpg",
    links: [
      { label: "Click Here", url: "https://www.ies.edu/nesjrcollege/" }
    ]
  },
  {
    title: "IES MANAGEMENT COLLEGE & RESEARCH CENTER",
    image: "https://www.ies.edu/images/campus/iesmcrc.jpg",
    links: [
      { label: "Click Here", url: "https://www.mcrc.ies.edu/" }
    ]
  },
  {
    title: "IES COLLEGE OF ARCHITECTURE",
    image: "https://www.ies.edu/images/campus/coa.jpg",
    links: [
      { label: "Click Here", url: "https://www.ies.edu/architecture/" }
    ]
  },
  {
    title: "IES INSTITUTE FOR SKILL DEVELOPMENT",
    image: "https://www.ies.edu/images/campus/IFSD.jpg",
    links: [
      { label: "Click Here", url: "https://www.ies.edu/instituteskilldevelopment/" }
    ]
  }
];

export default function CampusPage() {
  const [activeTab, setActiveTab] = useState<'state' | 'icse' | 'colleges'>('state');

  const getCampuses = () => {
    switch (activeTab) {
      case 'state':
        return stateBoardCampuses;
      case 'icse':
        return icseBoardCampuses;
      case 'colleges':
        return collegesCampuses;
    }
  };

  const getTabIcon = (tab: 'state' | 'icse' | 'colleges') => {
    switch (tab) {
      case 'state': return School;
      case 'icse': return GraduationCap;
      case 'colleges': return Building2;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Campus Directory
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Our Campuses
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium">
            Hover over any institution card to rotate it and access the direct portal link for its respective schools and divisions.
          </p>
        </div>
      </section>

      {/* --- TABS NAVIGATION --- */}
      <section className="bg-white border-b border-slate-200 py-6 sticky top-20 z-40 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            {[
              { id: 'state', label: 'IES State Board Schools' },
              { id: 'icse', label: 'IES ICSE Board Schools' },
              { id: 'colleges', label: 'IES Colleges/Institute' }
            ].map((tab) => {
              const Icon = getTabIcon(tab.id as 'state' | 'icse' | 'colleges');
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'state' | 'icse' | 'colleges')}
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-smooth flex items-center justify-center space-x-2 border cursor-pointer ${
                    isActive
                      ? 'bg-[#b0261b] border-transparent text-white shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 hover:border-slate-300'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#b0261b]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- EXPLORER GRID --- */}
      <section className="py-20 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {getCampuses().map((campus, idx) => (
              <FlipCard key={`${activeTab}-${idx}`} campus={campus} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FlipCard({ campus }: { campus: Campus }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="relative w-full h-[340px] perspective-1000 select-none"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0 w-full h-full rounded-3xl bg-white border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between z-10"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="relative w-full h-56 bg-slate-100 overflow-hidden">
            <div className="absolute inset-0 bg-black/[0.02] z-10 pointer-events-none" />
            <img
              src={campus.image}
              alt={campus.title}
              className="w-full h-full object-cover select-none"
              loading="lazy"
              draggable={false}
            />
          </div>
          <div className="p-6 flex-grow flex items-center justify-center text-center">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-800 leading-snug">
              {campus.title}
            </h3>
          </div>
        </div>

        {/* Back Side */}
        <div
          className="absolute inset-0 w-full h-full rounded-3xl bg-slate-50 border border-slate-200 shadow-md p-6 overflow-y-auto flex flex-col justify-between z-20"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="space-y-4">
            <h4 className="text-slate-900 font-extrabold text-xs tracking-wider uppercase border-b border-[#b0261b] pb-2 text-left">
              Available Divisions
            </h4>
            <ol className="space-y-2.5 text-xs text-left">
              {campus.links.map((link, lIdx) => {
                const isInternal = link.url.startsWith('/');
                return (
                  <li key={lIdx} className="flex items-start">
                    <span className="text-[#b0261b] font-black mr-2 select-none text-[11px] shrink-0">
                      {lIdx + 1}.
                    </span>
                    <a
                      href={link.url}
                      target={isInternal ? undefined : "_blank"}
                      rel={isInternal ? undefined : "noopener noreferrer"}
                      className="text-slate-650 hover:text-[#b0261b] transition-smooth font-semibold flex items-center leading-normal group/link"
                      onClick={(e) => e.stopPropagation()} // Prevent flipping when clicking link
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="w-3 h-3 ml-1 text-slate-400 group-hover/link:text-[#b0261b] transition-smooth shrink-0" />
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>

          {campus.detailPage && (
            <a
              href={campus.detailPage}
              className="my-3 w-full inline-flex items-center justify-center py-2.5 bg-[#b0261b] hover:bg-[#8f1e15] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-smooth shadow-2xs group/explore"
              onClick={(e) => e.stopPropagation()}
            >
              <span>Explore Campus Hub</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover/explore:translate-x-0.5" />
            </a>
          )}

          <div className="text-[9px] text-slate-400 font-extrabold tracking-widest text-center uppercase select-none pt-4 border-t border-slate-200">
            Value Addition Through Education
          </div>
        </div>
      </motion.div>
    </div>
  );
}
