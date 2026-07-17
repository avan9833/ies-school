"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  School, GraduationCap, Building2, MapPin, ExternalLink, 
  ArrowLeft, Award, CheckCircle2, Phone, Mail, BookOpen, 
  FileText, Calendar, Bell, Users, MessageSquare, Quote, X
} from 'lucide-react';

interface SchoolDetail {
  name: string;
  type: 'Pre-Primary' | 'Primary' | 'Secondary';
  medium: 'English' | 'Marathi';
  desc: string;
  url: string;
  stats: string;
}

const schoolsList: SchoolDetail[] = [
  {
    name: "IES KG & Balodyan",
    type: 'Pre-Primary',
    medium: 'English',
    desc: "A nurturing and playful early-education center where children initiate their academic journey with activities, songs, and visual aids.",
    url: "/campus/dadar-east/schools/kg-balodyan",
    stats: "Ages 3 - 5 | Creative Play Rooms"
  },
  {
    name: "IES Padamakar Dhamdhere Eng. Med. Pri.",
    type: 'Primary',
    medium: 'English',
    desc: "Delivering strong foundational knowledge in science, mathematics, and communicative English under a caring regional curriculum.",
    url: "/campus/dadar-east/schools/dhamdhere-primary",
    stats: "Grades 1 - 4 | Smart Classrooms"
  },
  {
    name: "IES Patkar Guruji Vidyalaya Mar. Pri",
    type: 'Primary',
    medium: 'Marathi',
    desc: "A cornerstone primary school teaching standard curricula in Marathi medium, keeping cultural heritage and language roots strong.",
    url: "/campus/dadar-east/schools/patkar-primary",
    stats: "Grades 1 - 4 | Heritage Values"
  },
  {
    name: "IES V N Sule Guruji",
    type: 'Secondary',
    medium: 'English',
    desc: "One of the most distinguished schools in Mumbai, noted for outstanding SSC board academic merits and stellar sports championships.",
    url: "/campus/dadar-east/schools/vnsule",
    stats: "Grades 5 - 10 | Rich Lab Facilities"
  },
  {
    name: "IES Raja Shivaji Vidyalaya Mar. Sec.",
    type: 'Secondary',
    medium: 'Marathi',
    desc: "A prestigious secondary school offering state-board Marathi medium instruction with a rich history of producing rank holders.",
    url: "/campus/dadar-east/schools/raja-shivaji",
    stats: "Grades 5 - 10 | Historical Wing"
  },
  {
    name: "IES Digambar Patkar Vidyalaya Mar. Sec.",
    type: 'Secondary',
    medium: 'Marathi',
    desc: "Focused on holistic secondary development, blending traditional values with technology training for Marathi medium students.",
    url: "/campus/dadar-east/schools/digambar-patkar",
    stats: "Grades 5 - 10 | Cultural Excellence"
  }
];

const campusAmenities = [
  {
    title: "Centennial Heritage Building",
    desc: "Historic structure blending architectural legacy with state-of-the-art updates.",
    icon: Building2
  },
  {
    title: "Vast Sports Playground",
    desc: "Dedicated ground training students in cricket, football, gymnastics, and athletics.",
    icon: Award
  },
  {
    title: "Equipped Science Labs",
    desc: "Full-scale Physics, Chemistry, and Biology laboratories for practical training.",
    icon: GraduationCap
  },
  {
    title: "Centralized Library",
    desc: "Housing thousands of academic reference materials, fiction, and journals.",
    icon: BookOpen
  }
];

const activeNotices = [
  {
    title: "Secondary Student ID & Password on MS Teams",
    date: "Aug 24, 2026",
    url: "https://www.ies.edu/vnsule/data/sec_notice_dated_24082021.pdf"
  },
  {
    title: "Secondary Result Notice & Academic Summary",
    date: "Apr 21, 2026",
    url: "https://www.ies.edu/vnsule/data/sec_result_2020_21.pdf"
  },
  {
    title: "Dadar East Complex Notice of Reopening",
    date: "Nov 17, 2025",
    url: "https://www.ies.edu/vnsule/data/sec_reopening_school_17112020.pdf"
  },
  {
    title: "Notice on Entries in School Leaving Certificate",
    date: "Oct 05, 2025",
    url: "https://www.ies.edu/vnsule/data/notice_leaving_certificate_2020_21.pdf"
  }
];

export default function DadarEastCampusPage() {
  const [filter, setFilter] = useState<'All' | 'Pre-Primary' | 'Primary' | 'Secondary'>('All');
  const [selectedMessage, setSelectedMessage] = useState<'chairman' | 'headmistress' | null>(null);

  const filteredSchools = schoolsList.filter(school => {
    if (filter === 'All') return true;
    return school.type === filter;
  });

  return (
    <div className="pt-20">
      {/* --- HERO HEADER --- */}
      <section className="relative pt-16 pb-24 bg-gradient-to-br from-[#963932] via-[#4a1c18] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-red-950/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
            {/* Back to Campus Directory Link */}
            <a 
              href="/campus" 
              className="inline-flex items-center space-x-2 text-xs font-bold text-[#D4AF37] hover:text-white transition-smooth border border-[#D4AF37]/30 hover:border-white/50 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xs cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Campus Directory</span>
            </a>

            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/50 tracking-widest uppercase">
              Centennial Flagship Campus
            </span>
            
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight">
              IES Raja Shivaji Vidyasankul
            </h1>
            <p className="text-sm sm:text-lg text-slate-300 font-medium">
              Dadar (East), Mumbai • Founded 1912
            </p>
            <div className="w-20 h-1.5 bg-[#D4AF37] rounded-full mt-2" />
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed font-medium">
              Known as the historical cradle of the Indian Education Society, this landmark campus houses 6 specialized institutions delivering top-tier educational excellence from Kindergarten to Secondary.
            </p>
          </div>
        </div>
      </section>

      {/* --- STATS OVERLAY BANNER --- */}
      <section className="relative z-20 -mt-8 max-w-5xl mx-auto px-4 w-full">
        <div className="bg-white border border-slate-250 shadow-xl rounded-3xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Founded In", val: "1912" },
            { label: "Active Schools", val: "6 Divisions" },
            { label: "Classrooms", val: "120+" },
            { label: "Campus Strength", val: "5,000+ Students" }
          ].map((stat, idx) => (
            <div key={idx} className="space-y-1 border-r border-slate-100 last:border-0 pr-4 last:pr-0">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{stat.label}</span>
              <span className="text-xl sm:text-2xl font-serif font-black text-[#963932]">{stat.val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- ACTIVE NOTICE BOARD (From original website) --- */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xs space-y-6">
            <div className="flex items-center space-x-3 border-b border-slate-250 pb-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-[#963932] flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5 animate-swing" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-extrabold text-slate-800">Campus Notice Board</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Latest Official Circulars & Advisories</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeNotices.map((notice, idx) => (
                <a
                  key={idx}
                  href={notice.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-slate-200 hover:border-[#963932]/40 rounded-2xl p-4 flex items-start space-x-3 transition-smooth group/notice"
                >
                  <FileText className="w-5 h-5 text-[#963932] shrink-0 mt-0.5 group-hover/notice:scale-110 transition-transform" />
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 flex items-center">
                      <Calendar className="w-3 h-3 mr-1 text-[#D4AF37]" />
                      {notice.date}
                    </span>
                    <h4 className="text-xs font-bold text-slate-800 group-hover/notice:text-[#963932] transition-smooth leading-snug">
                      {notice.title}
                    </h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- LEADERSHIP DESK MESSAGES (From original website) --- */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#963932] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Leadership Desk
            </span>
            <h2 className="text-3xl font-serif font-extrabold text-slate-900 tracking-tight">Messages from Leadership</h2>
            <div className="w-12 h-1 bg-[#963932] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto font-medium">
              Words of guidance and objectives from our Governing Council and school directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Chairman Desk */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs group hover:border-[#963932]/30 transition-smooth">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-slate-100 shrink-0">
                    <img 
                      src="https://www.ies.edu/images/president_sagar_sule01.jpg" 
                      alt="Shri Sagar A. Sule" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif font-extrabold text-slate-800 text-sm sm:text-base leading-snug">Shri. Sagar A. Sule</h4>
                    <span className="text-[10px] uppercase font-black text-[#963932] tracking-wider block">Chairman</span>
                  </div>
                </div>

                <div className="relative p-4 bg-slate-50 border-l-4 border-[#D4AF37] rounded-r-2xl font-medium">
                  <Quote className="absolute -top-3 right-3 w-8 h-8 text-[#D4AF37]/15" />
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                    "Recognizing students’ potential and channelizing their ingenuity in a progressive direction that best suits their liking..."
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedMessage('chairman')}
                className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#963932] hover:text-white text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-250 hover:border-transparent transition-smooth cursor-pointer"
              >
                Read Chairman Message
              </button>
            </div>

            {/* Headmistress Desk */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs group hover:border-[#963932]/30 transition-smooth">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-slate-100 shrink-0">
                    <img 
                      src="https://www.ies.edu/images/principle.jpg" 
                      alt="Smt. Shamal Chandrama Kalgutkar" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif font-extrabold text-slate-800 text-sm sm:text-base leading-snug">Smt. Shamal C. Kalgutkar</h4>
                    <span className="text-[10px] uppercase font-black text-[#963932] tracking-wider block">Headmistress</span>
                  </div>
                </div>

                <div className="relative p-4 bg-slate-50 border-l-4 border-[#D4AF37] rounded-r-2xl font-medium">
                  <Quote className="absolute -top-3 right-3 w-8 h-8 text-[#D4AF37]/15" />
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic">
                    "Education is not preparation for life; education is life itself. It is apt for changing the world we live in..."
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedMessage('headmistress')}
                className="mt-6 w-full py-2.5 bg-slate-50 hover:bg-[#963932] hover:text-white text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-250 hover:border-transparent transition-smooth cursor-pointer"
              >
                Read Headmistress Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- LEADERSHIP MESSAGE DETAIL MODAL --- */}
      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMessage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-6 text-left relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-2 bg-[#963932]" />
              
              <div className="flex justify-between items-start pt-2">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200">
                    <img 
                      src={selectedMessage === 'chairman' ? 'https://www.ies.edu/images/president_sagar_sule01.jpg' : 'https://www.ies.edu/images/principle.jpg'}
                      alt="Portrait"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-slate-900 leading-snug">
                      {selectedMessage === 'chairman' ? 'Shri. Sagar A. Sule' : 'Smt. Shamal Chandrama Kalgutkar'}
                    </h3>
                    <span className="text-[9px] uppercase font-black text-[#963932] tracking-wider block">
                      {selectedMessage === 'chairman' ? 'Chairman Desk' : 'Headmistress Desk'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-smooth"
                  aria-label="Close message"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl max-h-60 overflow-y-auto font-medium">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedMessage === 'chairman' ? (
                    "Recognizing students’ potential and channelizing their ingenuity in a progressive direction that best suits their liking, may it be sports or fine arts, is a knack that the multi-faceted teaching and non-teaching staff members at our school practice. We strive to provide a stimulating learning environment where children are empowered to dream big and build logical thinking frameworks for work and life."
                  ) : (
                    "Education is not preparation for life; education is life itself. - John Dewey. This quote is apt for the changing world we live in. Steadfast in faith and dedication, we aim to rise above the ordinary chalk and duster method of teaching by developing hi-tech computer-aided education which can transform young minds. We nurture logic, character, and regional integrity, preparing students for tomorrow."
                  )}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex justify-end">
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-smooth"
                >
                  Close Desk
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HISTORICAL HERITAGE SECTION --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Box */}
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
              <img 
                src="https://www.ies.edu/images/campus/ies_rsv.jpg" 
                alt="IES Raja Shivaji Vidyasankul Campus Building" 
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-102 transition-smooth"
              />
              <div className="absolute bottom-6 left-6 z-20 text-white">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] bg-black/40 backdrop-blur-md px-3 py-1 rounded-md border border-white/10">
                  Established 1912
                </span>
                <h3 className="text-lg font-serif font-extrabold mt-2 drop-shadow-md">The Historic Gateway to Value-Add Learning</h3>
              </div>
            </div>

            {/* Story Box */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#963932] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
                Our Roots
              </span>
              <h2 className="text-3xl font-serif font-extrabold text-slate-900 tracking-tight leading-tight">
                Over a Century of Educational Legacy in Dadar
              </h2>
              <div className="w-12 h-1 bg-[#963932] rounded-full" />
              
              <div className="space-y-4 text-xs sm:text-sm text-slate-650 leading-relaxed font-medium">
                <p>
                  In the year 1912, a group of visionaries started the King George School in Dadar East to build a nurturing ground for local education. By 1917, the Indian Education Society was legally registered as a charitable trust to nourish and steer this academic mission.
                </p>
                <p>
                  In 1989, the vast Dadar East educational zone was renamed <strong>Raja Shivaji Vidya Sankul</strong> in honor of the great Maratha ruler. Today, the campus stands as a landmark of academic excellence, housing state and primary schools in both English and Marathi mediums.
                </p>
              </div>

              {/* Key Milestones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  "Flags off under English & Marathi media",
                  "Birthplace of the IES trust system",
                  "Renowned for excellent SSC board merit list",
                  "Vast playgrounds & sports facilities"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs font-semibold text-slate-750 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#963932] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CONSTITUENT SCHOOLS PORTFOLIO --- */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section title */}
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#963932] bg-red-50/80 border border-red-100/60 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Constituent Institutions
            </span>
            <h2 className="text-3xl font-serif font-extrabold text-slate-900 tracking-tight">
              Divisions & Schools
            </h2>
            <div className="w-16 h-1 bg-[#963932] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto font-medium">
              Our campus hosts separate divisions for Kindergarten, Primary, and Secondary studies. Use the options below to filter.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {(['All', 'Pre-Primary', 'Primary', 'Secondary'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-smooth border cursor-pointer ${
                  filter === tab
                    ? 'bg-[#963932] border-transparent text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-650 hover:text-slate-950 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Schools Grid */}
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            <AnimatePresence mode="popLayout">
              {filteredSchools.map((school) => (
                <motion.div
                  layout
                  key={school.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-smooth flex flex-col justify-between p-6 sm:p-8"
                >
                  <div className="space-y-4">
                    {/* Tags / Badges */}
                    <div className="flex justify-between items-center">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                        school.type === 'Pre-Primary' ? 'bg-amber-50 text-amber-705 border border-amber-250/20' :
                        school.type === 'Primary' ? 'bg-blue-50 text-blue-705 border border-blue-250/20' :
                        'bg-emerald-50 text-emerald-705 border border-emerald-250/20'
                      }`}>
                        {school.type}
                      </span>
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">
                        {school.medium} Medium
                      </span>
                    </div>

                    {/* School Name */}
                    <h3 className="text-lg font-bold text-slate-800 leading-snug">
                      {school.name}
                    </h3>
                    
                    {/* Stats details */}
                    <p className="text-[11px] font-semibold text-[#963932] bg-red-50/50 border border-red-100/40 px-3 py-1.5 rounded-xl">
                      {school.stats}
                    </p>

                    <p className="text-slate-500 text-xs leading-relaxed font-medium">
                      {school.desc}
                    </p>
                  </div>

                  {/* Portal Link Footer */}
                  <div className="pt-6 border-t border-slate-100 mt-6">
                    <a
                      href={school.url}
                      className="w-full inline-flex items-center justify-center py-3 bg-slate-50 hover:bg-[#963932] hover:text-white border border-slate-200 hover:border-transparent text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-smooth group/btn"
                    >
                      <span>Explore School Portal</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1.5 group-hover/btn:scale-110 transition-transform text-[#D4AF37]" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* --- CAMPUS FEATURES/AMENITIES --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Header Column */}
            <div className="space-y-4 lg:col-span-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#963932] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
                Facilities
              </span>
              <h2 className="text-3xl font-serif font-extrabold text-slate-900 tracking-tight leading-tight">
                Modern Infrastructural Setup
              </h2>
              <div className="w-12 h-1 bg-[#963932] rounded-full" />
              <p className="text-xs sm:text-sm text-slate-550 leading-relaxed font-medium">
                The Raja Shivaji Vidyasankul blends historical integrity with contemporary tools, fostering a creative and functional learning landscape.
              </p>
            </div>

            {/* Grid of Amenities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:col-span-2">
              {campusAmenities.map((amenity, idx) => {
                const Icon = amenity.icon;
                return (
                  <div key={idx} className="flex space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center shrink-0 border border-red-100 text-[#963932]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm sm:text-base text-slate-800">{amenity.title}</h4>
                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">{amenity.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* --- ENROLLMENT & CONTACT BANNER --- */}
      <section className="bg-gradient-to-br from-[#963932] to-slate-950 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8 font-medium">
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-tight">
            Apply for Enrollment or Plan a Visit
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Contact the Dadar East central administrative office for queries regarding admission availability, fee structure, and document submission guidelines.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="/campus/dadar-east/admissions"
              className="px-8 py-3.5 bg-[#D4AF37] hover:bg-[#bda13b] text-slate-950 font-bold uppercase tracking-wider text-xs rounded-xl transition-smooth shadow-lg hover:scale-102 flex items-center justify-center space-x-2"
            >
              <span>View Admissions Guidelines</span>
            </a>
            <a 
              href="/campus/dadar-east/contact"
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold uppercase tracking-wider text-xs rounded-xl transition-smooth flex items-center justify-center space-x-2"
            >
              <span>Contact Campus Desk</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-6 text-xs text-slate-350 border-t border-white/10 max-w-2xl mx-auto font-medium">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>Hindu Colony, Dadar East, Mumbai - 400014</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>+91 22 2419 9000</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#D4AF37]" />
              <span>rsv.info@ies.edu</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
