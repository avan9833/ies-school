"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, BookOpen, Trophy, Star, ChevronDown, ChevronUp, 
  User, GraduationCap, Users, ShieldCheck
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// --- EXACT DATABASE SOURCED FROM ACHIEVEMENTS.HTML ---

const nationalAwardees = [
  {
    name: "Late Shri M. D. Harne Guruji",
    image: "/images/awards/late_shri_md_harne_guruji.jpg"
  },
  {
    name: "Late Shri Pundlik Yashwant Patkar",
    image: "/images/awards/late_shri_pundlik_yashwant_patkar.jpg"
  },
  {
    name: "Smt. Vaishali Tamhane",
    image: "/images/awards/smt_vaishali_tamhane.jpg"
  }
];

const mayorsAwards = [
  { year: "2022-23", recipient: "Smt. Sharda Gajjelli", school: "Ashlane Primary English Medium" },
  { year: "2019-20", recipient: "Smt. Sunita Anabhule", school: "Patkar Guruji Vidyalaya" },
  { year: "2018-19", recipient: "Smt.Pritija Dalvi", school: "Harne Guruji Vidyalaya" },
  { year: "2018-19", recipient: "Smt.Priyanka Bhosale", school: "Nabar Guruji Vidyalaya" },
  { year: "2018-19", recipient: "Smt. Lalita Dhole", school: "Padmakar Dhamdhere English Medium Primary School" },
  { year: "2017-18", recipient: "Smt. Karuna Gajjalla", school: "New English Primary School" },
  { year: "2017-18", recipient: "Smt. Shobhana Hegde", school: "Patkar Guruji Vidyalaya" },
  { year: "2016-17", recipient: "Smt. Shobha Pawar", school: "Padmakar Dhamdhere English Medium Primary School" },
  { year: "2014-15", recipient: "Smt. Anjana Roy", school: "Padmakar Dhamdhere English Medium Primary School" },
  { year: "2013-14", recipient: "Shri. Vinay Dhatrak", school: "Chandrkant Patkar Vidyalaya Primary School" },
  { year: "2013-14", recipient: "Smt. Ashwini Kamble", school: "Ash Lane English Medium Primary School" },
  { year: "2012-13", recipient: "Smt. Madhuri Belsarkar", school: "Padmakar Dhamdhere English Medium Primary School" },
  { year: "2011-12", recipient: "Shri Madhukar Chavan", school: "Vashi Primary School" },
  { year: "2010-11", recipient: "Smt. Bharati Bhandari", school: "Vashi Primary School" },
  { year: "2010-11", recipient: "Shri Vivek Tamhankar", school: "Chandrkant Patkar Vidyalaya Secondary School" },
  { year: "2010-11", recipient: "Shri Gulabrao Patil", school: "Chandrkant Patkar Vidyalaya Secondary School" },
  { year: "2004 -2005", recipient: "Smt. Shamal Vechlekar", school: "Patkar Guruji Vidyalaya" },
  { year: "2004 -2005", recipient: "Shri R.B Chaudhary", school: "Patkar Guruji Vidyalaya" },
  { year: "2001-2002", recipient: "Smt. Asha Bhirangi", school: "Bhandup Primary School" },
  { year: "2000-2001", recipient: "Smt. Veena Navalkar", school: "Ash Lane English Medium Primary School" },
  { year: "1999-2000", recipient: "Smt. Mandakini Joshi", school: "Patkar Guruji Vidyalaya" },
  { year: "1999-2000", recipient: "Smt. Rajani Talwar", school: "Manik Vidyamandir" },
  { year: "1998-1999", recipient: "Smt. Bharati Iyer", school: "Charkop Primary School" },
  { year: "1998-1999", recipient: "Smt. Archana Tendulkar", school: "Harne Guruji Vidyalaya" },
  { year: "1998-1999", recipient: "Smt. Kanchan Mhaske", school: "Bhandup Primary School" },
  { year: "1998-1999", recipient: "Smt. Rajani Rajput", school: "Mulund English Primary School" },
  { year: "1997-1998", recipient: "Smt. Manjit Rajput", school: "Ash Lane Primary English Medium School" },
  { year: "1996-1997", recipient: "Smt. Nayana Kariya", school: "Gujarathi Medium Primary School" },
  { year: "1995-1996", recipient: "Smt. Vaishali Tamhane", school: "Patkar Guruji Vidyalaya" },
  { year: "1993-1994", recipient: "Smt. Snehalata Varkhedkar", school: "Padmakar Dhamdhere English Medium Primary School" },
  { year: "1992-1993", recipient: "Smt. Shradha Pulekar", school: "Harne Guruji Vidyalaya" }
];

const otherAwardees = [
  "Shri. Kamalkant Keer",
  "Shri. S. G. Kulkarni",
  "Shri. Sadashiv Kakatkar",
  "Smt. Bharati Iyer",
  "Smt. Vijaya Wagh"
];

const scholarshipResults = [
  { year: "2024-25", middleSchool: "118", highSchool: "115" },
  { year: "2023-24", middleSchool: "127", highSchool: "132" },
  { year: "2022-23", middleSchool: "108", highSchool: "117" },
  { year: "2021-22", middleSchool: "63", highSchool: "49" },
  { year: "2020-21", middleSchool: "Exam not held", highSchool: "Exam not held" },
  { year: "2019-20", middleSchool: "148", highSchool: "139" },
  { year: "2018-19", middleSchool: "164", highSchool: "157" },
  { year: "2017-18", middleSchool: "135", highSchool: "158" },
  { year: "2016-17", middleSchool: "156", highSchool: "184" },
  { year: "2015-16", middleSchool: "NA", highSchool: "NA" },
  { year: "2014-15", middleSchool: "226", highSchool: "208" },
  { year: "2013-14", middleSchool: "240", highSchool: "226" },
  { year: "2012-13", middleSchool: "255", highSchool: "244" },
  { year: "2011-12", middleSchool: "290", highSchool: "231" },
  { year: "2010-11", middleSchool: "324", highSchool: "195" },
  { year: "2008-09", middleSchool: "153", highSchool: "128" },
  { year: "2007-08", middleSchool: "137", highSchool: "146" },
  { year: "2006-07", middleSchool: "NA", highSchool: "226" },
  { year: "2005-06", middleSchool: "NA", highSchool: "NA" },
  { year: "2004-05", middleSchool: "132", highSchool: "143" },
  { year: "2003-04", middleSchool: "170", highSchool: "180" },
  { year: "2002-03", middleSchool: "154", highSchool: "224" },
  { year: "2001-02", middleSchool: "126", highSchool: "154" },
  { year: "1995-96", middleSchool: "128", highSchool: "125" },
  { year: "1994-95", middleSchool: "181", highSchool: "154" }
];

const middleSchoolRankers = [
  { year: "2008-09", name: "Omkar Shirsekar" },
  { year: "2007-08", name: "Uma Chandurkar" },
  { year: "2004-05", name: "Pawan Dongre" },
  { year: "1996-97", name: "Pratik Rege" },
  { year: "1995-96", name: "Niranjan Chavan" }
];

const meritoriousStudents = [
  { year: "2022-23", name: "Seher Gole" },
  { year: "2010-11", name: "Himani Tawade" },
  { year: "2008-09", name: "Navneet Meherol" },
  { year: "2008-09", name: "Mitali Khose" },
  { year: "1998-99", name: "Chakrapani Chitnis" },
  { year: "1995-96", name: "Uma Kinnarkar" },
  { year: "1992-93", name: "Amit Patwardhan" },
  { year: "1991-92", name: "Prajakta Joshi" }
];

const universityRankers = [
  { year: "2024-25", name: "Shatakshi Sawant -  IES College Of Architecture" },
  { year: "2024-25", name: "Mohit Chitnis -  IES College Of Architecture" },
  { year: "2024-25", name: "Srishti Dusane -  IES College Of Architecture" },
  { year: "2023-24", name: "Prathamesh Patil" },
  { year: "2023-24", name: "Sujay Zende" },
  { year: "2023-24", name: "Sayam Mulani" },
  { year: "2023-24", name: "Gargi Kulkarni" }
];

export default function AchievementsPage() {
  const [activeTab, setActiveTab] = useState<'faculty' | 'students'>('faculty');
  
  // Accordion Toggle States
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({
    nationalAwards: true,
    mayorsAwards: false,
    otherAwardees: false,
    scholarshipResult: true,
    middleSchoolList: false,
    meritoriousList: false,
    universityRankers: false
  });

  const togglePanel = (panelName: string) => {
    setOpenPanels(prev => ({
      ...prev,
      [panelName]: !prev[panelName]
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-wide uppercase">
            Indian Education Society
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Achievements
          </h1>
        </div>
      </section>

      {/* --- TABS --- */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center h-16 items-center space-x-6">
            <button
              onClick={() => setActiveTab('faculty')}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-extrabold uppercase tracking-wider transition-smooth ${
                activeTab === 'faculty' 
                  ? 'bg-[#b0261b] text-white shadow-md' 
                  : 'text-slate-650 hover:bg-slate-50 hover:text-[#b0261b]'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Faculty</span>
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-extrabold uppercase tracking-wider transition-smooth ${
                activeTab === 'students' 
                  ? 'bg-[#b0261b] text-white shadow-md' 
                  : 'text-slate-650 hover:bg-slate-50 hover:text-[#b0261b]'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Students</span>
            </button>
          </div>
        </div>
      </section>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          {activeTab === 'faculty' ? (
            <motion.div
              key="faculty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 max-w-4xl mx-auto"
            >
              {/* --- PANEL 1: NATIONAL AWARDS --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('nationalAwards')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">National Awards</span>
                  </div>
                  {openPanels.nationalAwards ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.nationalAwards && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 space-y-6">
                        <p className="text-xs sm:text-sm text-slate-650 leading-relaxed pl-2 border-l-2 border-[#b0261b]/30">
                          National award to the Teachers, being awarded by the President of India on 5 September (Teacher&apos;s Day) every year as a president&apos;s recognition to meritorious teachers for their contribution in primary, middle and secondary schools of India.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pt-4 justify-center">
                          {nationalAwardees.map((teacher, idx) => (
                            <div 
                              key={idx} 
                              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-smooth hover:border-[#b0261b]/30 group flex flex-col w-full max-w-[285px] mx-auto text-center"
                            >
                              <div className="relative h-64 w-full bg-slate-50 overflow-hidden flex items-center justify-center border-b border-slate-100">
                                <User className="w-12 h-12 text-slate-300 absolute pointer-events-none" />
                                <img 
                                  src={teacher.image} 
                                  alt={teacher.name}
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                  }}
                                  className="w-full h-full object-cover transition-smooth group-hover:scale-105 relative z-10"
                                  draggable={false}
                                />
                              </div>
                              <div className="p-4 flex-grow flex items-center justify-center">
                                <h4 className="font-extrabold text-slate-850 text-sm tracking-wide group-hover:text-[#b0261b] transition-smooth leading-snug">
                                  {teacher.name}
                                </h4>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* --- PANEL 2: MAYORS AWARD --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('mayorsAwards')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">Recipients of Mayor’s Award</span>
                  </div>
                  {openPanels.mayorsAwards ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.mayorsAwards && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6">
                        <h3 className="text-base sm:text-lg font-black text-slate-800 mb-4">Recipients of Mayor’s Award</h3>
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-left border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-slate-900 text-white font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-950 text-center">
                                <th className="py-3 px-4 border-r border-slate-950 w-24 sm:w-32">Year</th>
                                <th className="py-3 px-4 border-r border-slate-950">Recipients</th>
                                <th className="py-3 px-4">IES School Name</th>
                              </tr>
                            </thead>
                            <tbody>
                              {mayorsAwards.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 border-b border-slate-150 last:border-0 font-medium text-slate-700 text-center">
                                  <td className="py-3 px-4 border-r border-slate-200 font-bold text-slate-800">{item.year}</td>
                                  <td className="py-3 px-4 border-r border-slate-200 font-extrabold text-slate-900">{item.recipient}</td>
                                  <td className="py-3 px-4 text-slate-600 text-left pl-6">{item.school}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* --- PANEL 3: OTHER AWARDEES --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('otherAwardees')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <ShieldCheck className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">Recipients of Other Awardees</span>
                  </div>
                  {openPanels.otherAwardees ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.otherAwardees && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6">
                        <h3 className="text-base sm:text-lg font-black text-slate-800 mb-4">Recipients of Other Awardees</h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {otherAwardees.map((name, idx) => (
                            <li key={idx} className="flex items-center space-x-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 text-xs sm:text-sm">
                              <span className="w-2 h-2 rounded-full bg-[#b0261b] shrink-0" />
                              <span>{name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="students"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 max-w-4xl mx-auto"
            >
              {/* --- PANEL 1: SCHOLARSHIP RESULT --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('scholarshipResult')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Trophy className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">Scholarship Result</span>
                  </div>
                  {openPanels.scholarshipResult ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.scholarshipResult && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 space-y-6">
                        <h6 className="text-center font-extrabold text-[#b0261b] text-[11px] sm:text-xs tracking-wider uppercase bg-red-50 py-2.5 px-4 rounded-xl border border-red-100/50">
                          OVER LAST 50 YEARS MORE THAN 5000 IES STUDENTS&apos; HAVE BAGGED PRESTIGEOUS SCHOLARSHIP THROUGHOUT MAHARASHTRA
                        </h6>
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-center border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-slate-900 text-white font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-950">
                                <th className="py-3 px-4 border-r border-slate-950">Year</th>
                                <th className="py-3 px-4 border-r border-slate-950">Middle School Scholarship</th>
                                <th className="py-3 px-4">High School Scholarship</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-150 font-medium text-slate-700">
                              {scholarshipResults.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-smooth">
                                  <td className="py-3 px-4 border-r border-slate-200 font-bold text-slate-800">{item.year}</td>
                                  <td className="py-3 px-4 border-r border-slate-200 font-bold">{item.middleSchool}</td>
                                  <td className="py-3 px-4 font-bold text-slate-900">{item.highSchool}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* --- PANEL 2: MIDDLE SCHOOL SCHOLARSHIP LIST --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('middleSchoolList')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">Middle School Scholarship List</span>
                  </div>
                  {openPanels.middleSchoolList ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.middleSchoolList && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 space-y-4">
                        <h6 className="text-center font-bold text-slate-600 text-xs leading-relaxed uppercase">
                          THE FOLLOWING IES STUDENTS STOOD FIRST IN THE MIDDLE SCHOOL SCHOLARSHIP EXAM HELD IN MAHARASHTRA.
                        </h6>
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-center border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-slate-900 text-white font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-950">
                                <th className="py-3 px-4 border-r border-slate-950 w-32">Year</th>
                                <th className="py-3 px-4">Name of the Students</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-150 font-medium text-slate-700">
                              {middleSchoolRankers.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-smooth">
                                  <td className="py-3 px-4 border-r border-slate-200 font-bold text-slate-850">{item.year}</td>
                                  <td className="py-3 px-4 font-extrabold text-slate-900">{item.name}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* --- PANEL 3: MERITORIOUS STUDENT LIST --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('meritoriousList')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">Meritorious Student List</span>
                  </div>
                  {openPanels.meritoriousList ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.meritoriousList && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 space-y-4">
                        <h6 className="text-center font-bold text-slate-600 text-xs leading-relaxed uppercase">
                          THE FOLLOWING IES STUDENTS SECURED PLACE IN MERIT LIST
                        </h6>
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-center border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-slate-900 text-white font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-950">
                                <th className="py-3 px-4 border-r border-slate-950 w-32">Year</th>
                                <th className="py-3 px-4">Name of the Students</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-150 font-medium text-slate-700">
                              {meritoriousStudents.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-smooth">
                                  <td className="py-3 px-4 border-r border-slate-200 font-bold text-slate-850">{item.year}</td>
                                  <td className="py-3 px-4 font-extrabold text-slate-900">{item.name}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* --- PANEL 4: UNIVERSITY RANKERS --- */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <button
                  onClick={() => togglePanel('universityRankers')}
                  className="w-full flex justify-between items-center px-6 py-4 bg-slate-50/80 hover:bg-slate-50 border-b border-slate-150 transition-smooth text-left"
                >
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="w-5 h-5 text-[#b0261b]" />
                    <span className="font-extrabold text-slate-800 text-sm sm:text-base">University Rankers</span>
                  </div>
                  {openPanels.universityRankers ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {openPanels.universityRankers && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-6 space-y-4">
                        <h6 className="text-center font-bold text-slate-600 text-xs leading-relaxed uppercase">
                          THE FOLLOWING IES STUDENTS SECURED RANK IN MERIT LIST
                        </h6>
                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-center border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-slate-900 text-white font-extrabold uppercase text-[10px] tracking-wider border-b border-slate-950">
                                <th className="py-3 px-4 border-r border-slate-950 w-32">Year</th>
                                <th className="py-3 px-4">Name of the Students</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-150 font-medium text-slate-700">
                              {universityRankers.map((item, idx) => (
                                <tr key={idx} className="hover:bg-slate-50 transition-smooth">
                                  <td className="py-3 px-4 border-r border-slate-200 font-bold text-slate-850">{item.year}</td>
                                  <td className="py-3 px-4 font-extrabold text-slate-900 text-center sm:text-left sm:pl-12">{item.name}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
