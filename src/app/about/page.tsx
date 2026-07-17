"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Award, Building2, ShieldCheck, 
  GraduationCap, HeartHandshake, X
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function AboutPage() {
  const [selectedMilestone, setSelectedMilestone] = useState<any>(null);

  const milestones = [
    {
      year: "1912",
      title: "King George School Established",
      desc: "Established in Dadar (E), Mumbai campus by dedicated youngsters to impart quality education and widen mental horizons.",
      icon: GraduationCap,
      side: "left",
      details: "In the year 1912, King George School was established in Dadar (E), Mumbai campus by a handful of dedicated and educated youngsters to impart quality education, with a thought that training widens the mental horizons of people.",
      milestoneLead: "Founder Youngsters Board"
    },
    {
      year: "1917",
      title: "Indian Education Society Born",
      desc: "On 17th November 1917, the society came into existence as an ideal Educational Charitable Trust in Dadar.",
      icon: BookOpen,
      side: "right",
      details: "On 17th November 1917, Indian Education Society came into existence. The dream was to have an ideal Educational Charitable Trust in the vicinity of Dadar.",
      milestoneLead: "IES Governing Council"
    },
    {
      year: "1918",
      title: "First Girls' School Launched",
      desc: "Desire for propagation of literacy amongst girls in Maharashtra, leading to the creation of the Dadar (W) school.",
      icon: HeartHandshake,
      side: "left",
      details: "Nowadays, everyone talks about educating the girl child and empowerment of women. IES started its first Girls’ School at Dadar (W) in 1918 with a desire for propagation of literacy amongst the girls in the State of Maharashtra. It helped cultivating the seeds for a new Girls’ school and one more school for boys at Dadar subsequently. This small institution of that time was nourished by late Shri B. N. Vaidya, late Shri S. V. Nabar, late Shri Manikrao Lotlikar and late Shri Padmakar Dhamdhere.",
      milestoneLead: "Women's Literacy Committee"
    },
    {
      year: "1968",
      title: "English Medium School",
      desc: "Spreading Indian cultural values in English to meet growing demands and establishing a network of schools.",
      icon: Building2,
      side: "right",
      details: "With the view of spreading our Indian cultural values in English, an English Medium School was started within the Dadar (E) campus in 1968. Besides academics, on account of the various cultural activities carried out and also due to the caring atmosphere created, the demand for new schools at various places gradually increased - thus creating a series of IES’s schools.",
      milestoneLead: "Academic Board"
    },
    {
      year: "1989",
      title: "Raja Shivaji Vidya Sankul & Higher Education",
      desc: "Dadar (E) campus named Raja Shivaji Vidya Sankul; launched Architecture & Management Colleges in Bandra (W).",
      icon: Award,
      side: "left",
      details: "Since 1989, the entire Dadar (E) campus is named as “Raja Shivaji Vidya Sankul”. More than 25 years ago, IES’s College of Architecture & Management College and Research Centre were started at our Bandra (W) campus as per the ongoing trends.",
      milestoneLead: "Trust Directorate"
    },
    {
      year: "Present",
      title: "106+ Years of Excellence",
      desc: "Providing value added education to 23,000+ students across 60 schools, 3 Colleges and a Skill Development Institute.",
      icon: ShieldCheck,
      side: "right",
      details: "... and now, for more than 106 years IES has been glittering and progressing in leaps and bounds. Today, Indian Education Society provides value added education to about 23000 students through its 60 schools, 3 Colleges and an Institute for Skill Development, all segregated in 18 campuses. Indian Education Society has spread its wings in all directions. All its schools are achieving creditable success by bagging laurels in various fields. With the help of immense contribution of its alumni, IES has reached the pinnacle of glory today. Now, amongst many families, it will be the 4th Generation proudly studying in IES’s schools. We can simply put it like this - Indian Education Society makes good students and good students make Indian Education Society!! May the Glory of INDIAN EDUCATION SOCIETY REMAIN and RISE in Future!!",
      milestoneLead: "Centennial Leadership Panel"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Trust Profile
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            About Indian Education Society
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium">
            Explore the glorious centennial history and legacy of one of the oldest educational charitable trusts in Maharashtra.
          </p>
        </div>
      </section>

      {/* --- ABOUT IES & CENTENNIAL LEGACY SECTION --- */}
      <section className="py-20 flex-grow relative overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-dots-pattern opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3 animate-fade-in">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50/80 border border-red-100/60 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Centennial Legacy
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Brief History of IES</h2>
            <div className="w-12 h-1 bg-[#b0261b] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-lg mx-auto">
              Follow our timeline from King George School in 1912 to a vast network of 60+ schools today. Click any era card to explore historical accounts.
            </p>
          </div>

          {/* Legacy Timeline */}
          <div className="relative max-w-4xl mx-auto pb-10">
            {/* Center Line for desktop, Left Line for mobile */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#b0261b] via-[#D4AF37] to-[#b0261b]" />

            <div className="space-y-12">
              {milestones.map((milestone, idx) => {
                const IconComponent = milestone.icon;
                return (
                  <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                    {/* Icon Bubble */}
                    <div className="absolute left-0.5 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#b0261b] flex items-center justify-center z-20 shadow-xs text-[#b0261b]">
                      <IconComponent className="w-4 h-4" />
                    </div>

                    {/* Left/Right Card Grid Layout */}
                    <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${milestone.side === 'left' ? 'md:pr-12 md:text-right' : 'md:translate-x-full md:pl-12 text-left'}`}>
                      <motion.div
                        onClick={() => setSelectedMilestone(milestone)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-smooth hover:border-[#b0261b]/35 group cursor-pointer"
                      >
                        <span className="inline-block text-xs font-black text-[#b0261b] tracking-wider mb-2 bg-red-50/80 px-2.5 py-0.5 rounded-md group-hover:bg-[#b0261b] group-hover:text-white transition-smooth">
                          {milestone.year}
                        </span>
                        <h3 className="text-base font-bold text-slate-800 mb-2 group-hover:text-[#b0261b] transition-smooth">{milestone.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{milestone.desc}</p>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* --- MILESTONE DETAIL MODAL --- */}
      <AnimatePresence>
        {selectedMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMilestone(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-6 text-left relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-[#b0261b]" />
              
              <div className="flex justify-between items-start pt-2">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-[#b0261b] bg-red-50 px-2.5 py-0.5 rounded-md border border-red-100">
                    Era: {selectedMilestone.year}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-2">{selectedMilestone.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedMilestone(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-smooth"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <span className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Historical Account</span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1.5">{selectedMilestone.details}</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex justify-between items-center text-xs">
                  <span className="text-slate-455 uppercase font-black text-[9px] tracking-wider">Operational Desk</span>
                  <span className="font-bold text-slate-800">{selectedMilestone.milestoneLead}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex justify-end">
                <button
                  onClick={() => setSelectedMilestone(null)}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-smooth"
                >
                  Close Archive
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
