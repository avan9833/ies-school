"use client";
import React from 'react';
import { BookOpen, Shield, Users, HeartHandshake, Award } from 'lucide-react';

export default function DadarEastAboutPage() {
  const founders = [
    {
      name: "Late Shri B. N. Vaidya",
      role: "Nourisher & Scholar",
      desc: "A legendary educator who devoted his life to shaping the pedagogical principles and educational standards of the school."
    },
    {
      name: "Late Shri S. V. Nabar",
      role: "Administrative Architect",
      desc: "Instrumental in establishing the organizational framework and structural expansion of the campus."
    },
    {
      name: "Late Shri Manikrao Lotlikar",
      role: "Visionary Trust Leader",
      desc: "Guided the trust with immense foresight, driving policies that expanded access to quality schooling in Mumbai."
    },
    {
      name: "Late Shri Padmakar Dhamdhere",
      role: "Foundational Benefactor",
      desc: "Contributed resources and leadership to cultivate a supportive and nurturing environment for thousands of pupils."
    }
  ];

  return (
    <div className="pt-20">
      {/* --- PAGE HEADER --- */}
      <section className="relative pt-16 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Campus Legacy
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            About Our Campus
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
            Discover the rich historical archives, vision, and core leadership values that underpin Raja Shivaji Vidyasankul.
          </p>
        </div>
      </section>

      {/* --- VISION & MISSION --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Vision Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 hover:border-[#b0261b]/30 transition-smooth">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center border border-red-100 text-[#b0261b]">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Our Vision</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                To foster educational excellence, promote cultural integrity, and prepare students to become responsible, knowledgeable, and compassionate global citizens who contribute meaningfully to society.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-2xs space-y-4 hover:border-[#b0261b]/30 transition-smooth">
              <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center border border-red-100 text-[#b0261b]">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Our Mission</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Imparting holistic, value-added instructions that blend academic rigor with extracurricular achievements. We aim to nurture logical thinking, scientific temper, and deep-seated ethical values in every pupil.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- HISTORIC TIMELINE ARCHIVE --- */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-medium">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Historical Milestones
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our Heritage Walkway</h2>
            <div className="w-12 h-1 bg-[#b0261b] mx-auto rounded-full" />
          </div>

          <div className="relative pl-6 sm:pl-8 border-l border-slate-300 space-y-8 pt-4">
            {[
              {
                year: "1912 - The Genesis",
                title: "King George School Flags Off",
                desc: "A small cohort of dedicated youths established the school in Hindu Colony, Dadar, initiating a legacy of quality vernacular and English instruction."
              },
              {
                year: "1917 - Trust Formation",
                title: "Indian Education Society Registered",
                desc: "The trust came into legal existence to streamline school management, scale infrastructure, and setup academic standards."
              },
              {
                year: "1918 - Empowering Girls",
                title: "Inaugural Girls' Division",
                desc: "IES became a pioneer in women's empowerment by opening its first dedicated school for girls, advocating for gender parity in education."
              },
              {
                year: "1989 - Historic Renaming",
                title: "Raja Shivaji Vidya Sankul",
                desc: "The entire Dadar East complex was consolidated and renamed in honor of the Maratha visionary leader, cementing its status as IES's crown flagship."
              }
            ].map((milestone, idx) => (
              <div key={idx} className="relative space-y-2">
                {/* Bullet Node */}
                <div className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-[#b0261b] flex items-center justify-center" />
                
                <span className="text-xs font-black text-[#b0261b] tracking-wider block bg-red-50/50 border border-red-100/50 px-2 py-0.5 rounded-md w-fit">
                  {milestone.year}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-slate-800">{milestone.title}</h4>
                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed max-w-3xl">{milestone.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LEGENDARY FOUNDERS TRIBUTE --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Founding Pillars
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Tribute to Our Visionaries</h2>
            <div className="w-12 h-1 bg-[#b0261b] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto font-medium">
              We commemorate the selfless dedication of the founders who nurtured this school from its humble beginnings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {founders.map((founder, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-200 rounded-3xl p-6 text-center space-y-4 hover:shadow-md hover:border-[#b0261b]/35 transition-smooth"
              >
                <div className="w-14 h-14 rounded-full bg-red-50 border border-red-100 text-[#b0261b] flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-800 text-sm sm:text-base leading-tight">{founder.name}</h4>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#b0261b]">{founder.role}</span>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  {founder.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CORE ACCENT ROW --- */}
      <section className="bg-[#b0261b] text-white py-12 select-none text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3 font-medium">
          <HeartHandshake className="w-10 h-10 mx-auto text-[#D4AF37]" />
          <p className="text-sm sm:text-lg italic tracking-wide">
            "Value addition through education, bridging legacy with the aspirations of the tomorrow."
          </p>
        </div>
      </section>
    </div>
  );
}
