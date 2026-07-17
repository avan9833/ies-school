"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Award, Users, BookOpen, GraduationCap } from 'lucide-react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

interface Member {
  name: string;
  role: string;
  image: string;
  category: 'trustees' | 'members' | 'heads' | 'teachers';
  specialRole?: string;
}

const members: Member[] = [
  // Trustees & Office Bearers
  {
    name: "Shri. Sagar A. Sule",
    role: "President",
    image: "/images/governing-council/president_sagar_sule01.jpg",
    category: "trustees",
    specialRole: "President"
  },
  {
    name: "Shri. Gajanan V. Samant",
    role: "Vice President",
    image: "/images/governing-council/gajanan_samant_slide01.jpg",
    category: "trustees",
    specialRole: "Vice President"
  },
  {
    name: "Shri. Ramesh S. Rao",
    role: "Vice President",
    image: "/images/governing-council/ramesh_rao_slide01.jpg",
    category: "trustees",
    specialRole: "Vice President"
  },
  {
    name: "Smt. Achala S. Joshi",
    role: "Trustee",
    image: "/images/governing-council/ajoshi_slide01.jpg",
    category: "trustees"
  },
  {
    name: "Shri. Satish M. Lotlikar",
    role: "Trustee",
    image: "/images/governing-council/satish_lotlikar_slide01.jpg",
    category: "trustees"
  },
  {
    name: "Shri. Satish R. Nayak",
    role: "Trustee",
    image: "/images/governing-council/satish_nayak_slide01.jpg",
    category: "trustees"
  },
  {
    name: "Shri. Shailendra W. Gharse",
    role: "Honorary Secretary & CEO",
    image: "/images/governing-council/swg_slide01.jpg",
    category: "trustees"
  },

  // Governing Council Members
  {
    name: "Smt. Meenal M. Mohadikar",
    role: "Governing Council Member",
    image: "/images/governing-council/mohadikar_slide01.jpg",
    category: "members"
  },
  {
    name: "Shri. Suhas G. Rege",
    role: "Governing Council Member",
    image: "/images/governing-council/suhas_rege_slide01.jpg",
    category: "members"
  },
  {
    name: "Dr. Rajeev S. Joshi",
    role: "Governing Council Member",
    image: "/images/governing-council/rajeev_slide01.jpg",
    category: "members"
  },
  {
    name: "Shri. Sameer A. Tamhane",
    role: "Governing Council Member",
    image: "/images/governing-council/sameer_tamhane_slide01.jpg",
    category: "members"
  },
  {
    name: "Smt. Suchitra S. Patki",
    role: "Governing Council Member",
    image: "/images/governing-council/suchitra_patki_slide01.jpg",
    category: "members"
  },

  // Heads' Representatives
  {
    name: "Ar. Vinit R. Mirkar",
    role: "Heads' Representative",
    image: "/images/governing-council/vinit_mirkar_photo.jpg",
    category: "heads"
  },
  {
    name: "Smt. Shamal C. Kalgutkar",
    role: "Heads' Representative",
    image: "/images/governing-council/shamal_c_kalgutkar.jpg",
    category: "heads"
  },

  // Teachers' Representatives
  {
    name: "Dr. Mrunal U. Joshi",
    role: "Teachers' Representative",
    image: "/images/governing-council/mrunal_joshi.jpg",
    category: "teachers"
  },
  {
    name: "Smt. Varsha P. Mahajan",
    role: "Teachers' Representative",
    image: "/images/governing-council/varsha_p_mahajan.jpg",
    category: "teachers"
  },
  {
    name: "Smt. Laxmi G. Mhetre",
    role: "Teachers' Representative",
    image: "/images/governing-council/laxmi_g_mhetre.jpg",
    category: "teachers"
  }
];

const categories = [
  { id: 'all', label: 'All Members', icon: Users },
  { id: 'trustees', label: 'Office Bearers & Trustees', icon: Shield },
  { id: 'members', label: 'Council Members', icon: Award },
  { id: 'heads', label: "Heads' Representatives", icon: BookOpen },
  { id: 'teachers', label: "Teachers' Representatives", icon: GraduationCap }
];

const MemberCard = ({ member }: { member: Member }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-smooth hover:border-[#b0261b]/30 group flex flex-col items-center text-center space-y-4"
    >
      <div className="relative group">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#b0261b] via-[#D4AF37] to-[#b0261b] opacity-0 group-hover:opacity-60 blur-xs transition-smooth" />
        <div className="relative w-36 h-36 rounded-full bg-slate-50 overflow-hidden flex items-center justify-center border-4 border-white shadow-sm">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover transition-smooth group-hover:scale-105"
            draggable={false}
            loading="lazy"
          />
        </div>
      </div>
      <div>
        <h3 className="font-bold text-slate-900 text-sm tracking-wide group-hover:text-[#b0261b] transition-smooth">
          {member.name}
        </h3>
        <p className="text-[10px] text-[#b0261b] font-black tracking-widest uppercase mt-1">
          {member.role}
        </p>
      </div>
    </motion.div>
  );
};

const TrusteesLayout = () => {
  const president = members.find(m => m.specialRole === 'President');
  const vicePresidents = members.filter(m => m.specialRole === 'Vice President');
  const trusteesList = members.filter(m => m.category === 'trustees' && !m.specialRole && m.role === 'Trustee');
  const secretary = members.find(m => m.role === 'Honorary Secretary & CEO');

  return (
    <div className="space-y-12">
      {/* President Row */}
      {president && (
        <div className="flex justify-center">
          <div className="w-full max-w-[280px]">
            <MemberCard member={president} />
          </div>
        </div>
      )}

      {/* Vice Presidents Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto justify-center">
        {vicePresidents.map((vp, idx) => (
          <div key={idx} className="w-full max-w-[280px] mx-auto">
            <MemberCard member={vp} />
          </div>
        ))}
      </div>

      {/* Trustees Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto justify-center">
        {trusteesList.map((t, idx) => (
          <div key={idx} className="w-full max-w-[280px] mx-auto">
            <MemberCard member={t} />
          </div>
        ))}
      </div>

      {/* Secretary Row */}
      {secretary && (
        <div className="flex justify-center">
          <div className="w-full max-w-[280px]">
            <MemberCard member={secretary} />
          </div>
        </div>
      )}
    </div>
  );
};

const MembersLayout = () => {
  const gcMembers = members.filter(m => m.category === 'members');
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto justify-center">
      {gcMembers.map((m, idx) => (
        <div key={idx} className="w-full max-w-[280px] mx-auto">
          <MemberCard member={m} />
        </div>
      ))}
    </div>
  );
};

const HeadsLayout = () => {
  const heads = members.filter(m => m.category === 'heads');
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto justify-center">
      {heads.map((m, idx) => (
        <div key={idx} className="w-full max-w-[280px] mx-auto">
          <MemberCard member={m} />
        </div>
      ))}
    </div>
  );
};

const TeachersLayout = () => {
  const teachers = members.filter(m => m.category === 'teachers');
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto justify-center">
      {teachers.map((m, idx) => (
        <div key={idx} className="w-full max-w-[280px] mx-auto">
          <MemberCard member={m} />
        </div>
      ))}
    </div>
  );
};

export default function GoverningCouncilPage() {
  const [activeTab, setActiveTab] = useState<string>('all');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Trust Governance
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Governing Council
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium">
            Meet the primary oversight body responsible for policy direction, academic standards, and strategic management of IES.
          </p>
        </div>
      </section>

      {/* --- TAB FILTERS --- */}
      <section className="py-8 bg-white border-b border-slate-200 sticky top-20 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-smooth cursor-pointer ${
                    isActive
                      ? 'bg-[#b0261b] text-white shadow-xs border border-[#b0261b]'
                      : 'bg-slate-50 text-slate-650 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- MEMBERS SECTION --- */}
      <section className="py-16 flex-grow relative bg-slate-50">
        <div className="absolute inset-0 bg-dots-pattern opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-16"
            >
              {/* Trustees & Office Bearers */}
              {(activeTab === 'all' || activeTab === 'trustees') && (
                <div className="space-y-8">
                  {activeTab === 'all' && (
                    <div className="text-center">
                      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide">
                        Office Bearers & Trustees
                      </h2>
                      <div className="w-10 h-1 bg-[#D4AF37] mx-auto mt-2 rounded-full" />
                    </div>
                  )}
                  <TrusteesLayout />
                </div>
              )}

              {/* Council Members */}
              {(activeTab === 'all' || activeTab === 'members') && (
                <div className="space-y-8">
                  {activeTab === 'all' && (
                    <div className="text-center pt-8">
                      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide">
                        Governing Council Members
                      </h2>
                      <div className="w-10 h-1 bg-[#D4AF37] mx-auto mt-2 rounded-full" />
                    </div>
                  )}
                  <MembersLayout />
                </div>
              )}

              {/* Heads' Representatives */}
              {(activeTab === 'all' || activeTab === 'heads') && (
                <div className="space-y-8">
                  {activeTab === 'all' && (
                    <div className="text-center pt-8">
                      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide">
                        Heads' Representatives
                      </h2>
                      <div className="w-10 h-1 bg-[#D4AF37] mx-auto mt-2 rounded-full" />
                    </div>
                  )}
                  <HeadsLayout />
                </div>
              )}

              {/* Teachers' Representatives */}
              {(activeTab === 'all' || activeTab === 'teachers') && (
                <div className="space-y-8">
                  {activeTab === 'all' && (
                    <div className="text-center pt-8">
                      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-wide">
                        Teachers' Representatives
                      </h2>
                      <div className="w-10 h-1 bg-[#D4AF37] mx-auto mt-2 rounded-full" />
                    </div>
                  )}
                  <TeachersLayout />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
}
