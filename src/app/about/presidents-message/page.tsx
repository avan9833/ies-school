"use client";
import React from 'react';
import { Quote } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

export default function PresidentsMessagePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Leadership Desk
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            President&apos;s Message
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium">
            Read the official address from the President of Indian Education Society on strategic academic transformation.
          </p>
        </div>
      </section>

      {/* --- PRESIDENT'S MESSAGE SECTION --- */}
      <section className="py-20 flex-grow relative overflow-hidden bg-white text-slate-800 border-b border-slate-200">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 bg-[#b0261b]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Side: President Portrait */}
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4 lg:sticky lg:top-24">
                <div className="relative group">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#b0261b] via-[#D4AF37] to-[#b0261b] opacity-75 blur-xs group-hover:opacity-100 transition-smooth" />
                  <div className="relative w-44 h-44 rounded-full bg-white overflow-hidden flex items-center justify-center border-4 border-white">
                    <img 
                      src="/images/president_photo.jpg" 
                      alt="President of Indian Education Society"
                      className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                      draggable={false}
                    />
                  </div>
                </div>
                
                <div>
                  <h3 className="font-bold text-slate-900 text-base tracking-wide">Shri. Sagar A. Sule</h3>
                  <p className="text-[10px] text-[#b0261b] font-black tracking-widest uppercase mt-1">President - IES</p>
                  <span className="inline-block mt-3 text-[10px] bg-slate-200/50 border border-slate-300/60 px-3 py-1 rounded-full text-slate-650 font-semibold uppercase tracking-wider">
                    Dadar Corporate HQ
                  </span>
                </div>
              </div>

              {/* Right Side: Message text */}
              <div className="lg:col-span-8 space-y-6 text-slate-650 relative pl-2">
                <Quote className="w-12 h-12 text-[#b0261b] opacity-10 absolute -top-8 -left-4 pointer-events-none" />
                
                <div className="space-y-4 text-xs sm:text-sm leading-relaxed pl-4">
                  <p className="font-extrabold text-slate-900 text-sm sm:text-base tracking-wide">
                    Greetings of the Day!!
                  </p>
                  <p>
                    Indian Education Society, an Educational Charitable Trust, which was established in 1917, has successfully completed more than 106 years.
                  </p>
                  <p>
                    As proud bearers of the legacy of this 100-plus years old Trust, we have been active in the field of education since the year 1912. It has grown to be a huge academic conglomerate comprising of more than 60 schools and 3 colleges, spread across 18 campuses within the state of Maharashtra.
                  </p>
                  <p>
                    The two ICSE Schools of Indian Education Society, IES Orion & IES’s Manik Vidyamandir, are doing quite well, recording noteworthy achievements year on year.
                  </p>
                  <p>
                    The New Education Policy (NEP) 2020 states that one of the main drivers of the education system will be extensive use of technology; and it also emphasises on the use of mother tongue or local language as the medium of instruction till Class 5, and possibly beyond.
                  </p>
                  <p>
                    With the very fact that the full-fledged implementation of NEP 2020 is in the offing, it is quite clear that IES needs to chart out a comprehensive strategy for its progressive pedagogical transformation.
                  </p>
                  <p>
                    Here, I would like to especially appreciate the efforts of IES’s Academic Advisory team as well as the teaching and non-teaching staff members for successfully adapting to and embracing the best practices of online and application-oriented teaching-learning processes in the classrooms.
                  </p>
                  <p>
                    The NEP 2020 strives to transform India into a vibrant knowledge society over the next few years through Government’s skill development initiatives, and aims at improving the quality of education by giving equal importance to creativity & innovation.
                  </p>
                  <p>
                    As initial steps, IES has already started an Institute for Skill Development at Dadar (West) and has created a state of the art Innovation and Incubation Centre at its Bandra (West) campus. Additionally, IES’s Management College and Research Centre has invested in a technocratic set-up of Bloomberg terminals for the benefit of its students.
                  </p>
                  <p>
                    IES’s students win lot of laurels and make IES proud – one such example is that of University of Mumbai’s B.Arch Course results declared in May 2024 wherein 1st, 3rd, 4th & 8th rank holder students are from IES’s College of Architecture, Mumbai.
                  </p>
                  <p className="font-semibold text-[#b0261b] italic border-l-2 border-[#b0261b]/35 pl-4 py-1">
                    &ldquo;The bottom line of our Educational Vision continues to be that IES will remain a leading educational institution with a reputation for progress in education and students excellence, by upgrading the value / quality of education.&rdquo;
                  </p>
                  <p>
                    The Management of IES solicits help, co-operation and generation of new ideas from its well-wishers to help achieve the vision of IES of creating an empowered student fraternity through Higher Education in the years to come.
                  </p>
                  <p className="font-bold text-[#b0261b] mt-6">
                    On behalf of Indian Education Society, I wish the very best to all the students!!
                  </p>
                </div>

                <div className="pl-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 tracking-wide">Shri. Sagar A. Sule</h4>
                    <p className="text-[11px] text-[#b0261b] font-bold tracking-wider uppercase mt-0.5">President - IES</p>
                  </div>
                  <div className="text-slate-400 font-serif italic text-xs tracking-wider opacity-60 hidden sm:block">
                    Official Message
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
