"use client";
import React from 'react';
import { ClipboardList, Calendar, CheckSquare, FileText, Info, HelpCircle } from 'lucide-react';

export default function DadarEastAdmissionsPage() {
  const admissionSteps = [
    {
      step: "01",
      title: "Online Inquiry & Registration",
      desc: "Complete the online enrollment form on the respective school portal or visit the campus administrative office to collect physical brochures."
    },
    {
      step: "02",
      title: "Document Submission & Verification",
      desc: "Submit photocopies of necessary records (birth certificate, previous transcript, Aadhaar card) to the administrative desk for checks."
    },
    {
      step: "03",
      title: "Parent-Student Interaction",
      desc: "Attend a brief interaction session designed to align family goals with the school's developmental philosophies. No high-pressure testing is conducted."
    },
    {
      step: "04",
      title: "Admission Confirmation & Fee Payment",
      desc: "Upon selection notice, complete the registration formalities by depositing academic fees to secure the student's seat."
    }
  ];

  const documentChecklist = [
    "Original and photocopy of Child's Birth Certificate.",
    "Aadhaar Card copy of the Child and both Parents.",
    "School Leaving Certificate (LC) from the previous school (duly signed for Grades 2 and above).",
    "Latest Progress Report / Transcript from the last attended school.",
    "Recent passport-sized photographs of the Child (3 copies) and Parents (1 copy each).",
    "Caste Certificate (if claiming merit under reservation categories)."
  ];

  return (
    <div className="pt-20">
      {/* --- PAGE HEADER --- */}
      <section className="relative pt-16 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Enrollment Desk
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Admissions Guidelines
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium">
            Find details regarding admission cycles, required documents, and candidate screening procedures for our schools.
          </p>
        </div>
      </section>

      {/* --- ADMISSION STEPS --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Procedure
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Step-by-Step Enrollment Journey</h2>
            <div className="w-12 h-1 bg-[#b0261b] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto font-medium">
              We maintain a transparent and stress-free enrollment pathway for prospective students and their families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {admissionSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-200 rounded-3xl p-6 relative hover:border-[#b0261b]/35 hover:shadow-md transition-smooth flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <span className="text-3xl font-black text-slate-200 block border-b border-slate-200 pb-2">{step.step}</span>
                  <h4 className="font-extrabold text-slate-800 text-sm sm:text-base leading-snug">{step.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- REQUIRED DOCUMENTS SECTION --- */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 font-medium">
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs">
              Checklist
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Required Documentation</h2>
            <div className="w-12 h-1 bg-[#b0261b] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              Please ensure you bring complete verified copies of the following documents during verification.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xs">
            {documentChecklist.map((doc, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700">
                <CheckSquare className="w-4 h-4 text-[#b0261b] shrink-0 mt-0.5" />
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- ADMISSION HELP DESK --- */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <HelpCircle className="w-12 h-12 mx-auto text-[#b0261b] animate-pulse" />
          <div className="space-y-3 font-medium">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">Have Questions? Reach Out</h3>
            <p className="text-slate-550 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
              Our central office is open for inquiries between **9:00 AM and 1:00 PM (Monday to Friday)**. Feel free to call us or write an email.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 max-w-md mx-auto grid grid-cols-2 gap-4 text-center text-xs font-bold uppercase tracking-wider text-slate-700">
            <div className="p-4 border-r border-slate-200 space-y-2">
              <span className="text-[10px] text-slate-400 font-extrabold">Hotline Desk</span>
              <p className="text-slate-800">+91 22 2419 9000</p>
            </div>
            <div className="p-4 space-y-2">
              <span className="text-[10px] text-slate-400 font-extrabold">Direct Email</span>
              <p className="text-slate-800 text-[10px] sm:text-xs">rsv.info@ies.edu</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
