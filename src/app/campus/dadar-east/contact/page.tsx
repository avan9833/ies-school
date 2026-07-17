"use client";
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, ExternalLink } from 'lucide-react';

export default function DadarEastContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    school: 'IES KG & Balodyan',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request
    setSubmitted(true);
    setFormState({
      name: '',
      email: '',
      phone: '',
      school: 'IES KG & Balodyan',
      message: ''
    });
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const schoolDirectory = [
    { name: "IES KG & Balodyan", phone: "+91 22 2419 9001", email: "kg.balodyan@ies.edu" },
    { name: "IES Padamakar Dhamdhere Eng. Med. Pri.", phone: "+91 22 2419 9002", email: "pdemp.primary@ies.edu" },
    { name: "IES Patkar Guruji Vidyalaya Mar. Pri", phone: "+91 22 2419 9003", email: "patkar.marathi@ies.edu" },
    { name: "IES V N Sule Guruji (Secondary)", phone: "+91 22 2419 9004", email: "vnsule.secondary@ies.edu" },
    { name: "IES Raja Shivaji Vidyalaya Mar. Sec.", phone: "+91 22 2419 9005", email: "rsv.marathi@ies.edu" },
    { name: "IES Digambar Patkar Vidyalaya Mar. Sec.", phone: "+91 22 2419 9006", email: "dpv.marathi@ies.edu" }
  ];

  return (
    <div className="pt-20">
      {/* --- PAGE HEADER --- */}
      <section className="relative pt-16 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Contact Campus
          </h1>
          <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-2" />
          <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium">
            Contact the central administration desk of Raja Shivaji Vidyasankul or find direct contact lines for individual divisions.
          </p>
        </div>
      </section>

      {/* --- FORM AND DIRECTORY --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
            
            {/* Interactive Enquiry Form */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">Campus Enquiry Desk</h3>
                <p className="text-slate-500 text-xs sm:text-sm font-medium">
                  Submit this form to reach the central administration desk for general queries or admissions.
                </p>
              </div>

              {submitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-250 text-emerald-800 text-xs sm:text-sm font-semibold rounded-2xl flex items-center space-x-2.5">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Enquiry submitted successfully! We will get back to you soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#b0261b] bg-white text-xs sm:text-sm font-medium transition-smooth"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#b0261b] bg-white text-xs sm:text-sm font-medium transition-smooth"
                      placeholder="name@example.com"
                    />
                  </div>
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formState.phone}
                      onChange={(e) => setFormState(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#b0261b] bg-white text-xs sm:text-sm font-medium transition-smooth"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>

                {/* Target Division */}
                <div className="space-y-1.5">
                  <label htmlFor="school" className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Interested Division</label>
                  <select
                    id="school"
                    value={formState.school}
                    onChange={(e) => setFormState(prev => ({ ...prev, school: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#b0261b] bg-white text-xs sm:text-sm font-bold text-slate-700 transition-smooth"
                  >
                    <option value="IES KG & Balodyan">IES KG & Balodyan</option>
                    <option value="IES Padamakar Dhamdhere Eng. Med. Pri.">IES Padamakar Dhamdhere Eng. Med. Pri.</option>
                    <option value="IES Patkar Guruji Vidyalaya Mar. Pri">IES Patkar Guruji Vidyalaya Mar. Pri</option>
                    <option value="IES V N Sule Guruji (Secondary)">IES V N Sule Guruji (Secondary)</option>
                    <option value="IES Raja Shivaji Vidyalaya Mar. Sec.">IES Raja Shivaji Vidyalaya Mar. Sec.</option>
                    <option value="IES Digambar Patkar Vidyalaya Mar. Sec.">IES Digambar Patkar Vidyalaya Mar. Sec.</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Your Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#b0261b] bg-white text-xs sm:text-sm font-medium transition-smooth"
                    placeholder="Write your query here..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-[#b0261b] hover:bg-[#8f1e15] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-smooth shadow-sm flex items-center justify-center space-x-2 hover:scale-102 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* School Directories */}
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">School Contacts</h3>
                <p className="text-slate-550 text-xs sm:text-sm font-medium">
                  Direct numbers and emails for each division residing inside the Dadar East campus building.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {schoolDirectory.map((school, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-2 hover:border-slate-350 transition-smooth">
                    <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm leading-snug">{school.name}</h4>
                    <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-500 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#b0261b]/80" />
                        <span>{school.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#b0261b]/80" />
                        <span className="text-[11px] sm:text-xs">{school.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- GEOLOCATION AND DETAILS --- */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto font-medium">
            <div className="bg-white border border-slate-150 rounded-2xl p-6 flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100 text-[#b0261b] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-800 text-sm">Physical Address</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Hindu Colony, Dadar East, Mumbai - 400014, Maharashtra, India.
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-150 rounded-2xl p-6 flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100 text-[#b0261b] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-800 text-sm">Telephone Hotline</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Phone: +91 22 2419 9000<br />
                  Desk Hours: 9:00 AM - 1:00 PM
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-150 rounded-2xl p-6 flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center border border-red-100 text-[#b0261b] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-800 text-sm">Electronic Mail</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  General Info: rsv.info@ies.edu<br />
                  Support: rsv.admin@ies.edu
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
