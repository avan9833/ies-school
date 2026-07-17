"use client";
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Clock, Sparkles, Send, 
  ArrowRight, GraduationCap, Building2, Briefcase, Users, 
  CheckCircle2, AlertCircle, Loader2, Info, Map
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// Define structures
interface ContactCard {
  title: string;
  icon: any;
  phone?: string;
  email: string;
  desc: string;
}

export default function ContactPage() {
  // Division Contact Desks Data
  const contactDesks: ContactCard[] = [
    {
      title: "Admissions Division",
      icon: GraduationCap,
      phone: "022-3515 9501",
      email: "admissions@ies.edu",
      desc: "For inquiries regarding student registration, fee structures, curriculum pathways, and central registry procedures."
    },
    {
      title: "Central Administrative Desk",
      icon: Building2,
      phone: "022-3515 9500",
      email: "admin@ies.edu",
      desc: "For general queries regarding trust compliance, institutional management, vendor tie-ups, and registry certifications."
    },
    {
      title: "Recruitment & Careers Desk",
      icon: Briefcase,
      email: "careers@ies.edu",
      desc: "For vacancy positions, resume submissions, schedule details for demo lectures, and internship alignments."
    },
    {
      title: "Alumni Association Office",
      icon: Users,
      email: "alumni@ies.edu",
      desc: "For regional meetup scheduling, annual homecoming organization, and professional mentoring program alignments."
    }
  ];

  // Inquiry Form States
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactFormRef = useRef<HTMLDivElement>(null);

  // Scroll to Form
  const scrollToForm = () => {
    contactFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Form Validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formValues.fullName.trim()) errors.fullName = "Full name is required";
    if (!formValues.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
      errors.email = "Invalid email format";
    }
    if (!formValues.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formValues.phone.replace(/\D/g, ''))) {
      errors.phone = "Provide a valid 10-digit mobile number";
    }
    if (!formValues.subject) errors.subject = "Please select an inquiry topic";
    if (!formValues.message.trim()) errors.message = "Message details are required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitProgress(0);

    // Simulate sending progress bar
    const interval = setInterval(() => {
      setSubmitProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSubmitting(false);
          setSubmitSuccess(true);
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const resetForm = () => {
    setFormValues({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setFormErrors({});
    setSubmitSuccess(false);
    setSubmitProgress(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth">
      <Navbar />

      {/* --- HERO HEADER --- */}
      <section className="relative pt-32 pb-24 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden">
        {/* Decorative Grid / Blurs */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -top-16 -right-16 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] left-10 w-96 h-96 bg-[#b0261b]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-extrabold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 mr-2 animate-pulse" /> IES Registrar General Desk
          </motion.span>

          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black tracking-tight leading-none"
          >
            Connect with <span className="text-[#D4AF37]">Our Office</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Have questions about admissions, alumni networks, career vacancies, or general management? Select a designated division support desk or submit an inquiry directly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <button 
              onClick={scrollToForm}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#b0261b] hover:bg-[#911f15] text-white font-bold rounded-xl shadow-md border-2 border-transparent transition-smooth hover:scale-[1.03] text-center cursor-pointer"
            >
              Submit Online Inquiry
            </button>
            <a 
              href="#desks"
              className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/25 backdrop-blur-xs transition-smooth text-center"
            >
              View Division Desks
            </a>
          </motion.div>
        </div>
      </section>

      {/* --- QUICK STATS / VISIT HOURS --- */}
      <section className="py-12 bg-white border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="py-4 md:py-0 md:px-6 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Headquarters Address</h4>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">Raja Shivaji Vidyasankul, Hindu Colony, Dadar (East), Mumbai - 450 014</p>
            </div>
            <div className="py-4 md:py-0 md:px-8 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Visiting General Hours</h4>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">Monday - Friday: 9.30 AM to 5.00 PM &bull; Closed weekends & public holidays</p>
            </div>
            <div className="py-4 md:py-0 md:px-8 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">General Board Desk</h4>
              <p className="text-xs sm:text-sm font-semibold text-slate-700">022 - 3515 9500 &bull; admin@ies.edu</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- DIVISION CONTACT CARDS --- */}
      <section id="desks" className="py-24 bg-slate-50 border-b border-slate-150 relative">
        <div className="absolute inset-0 bg-dots-pattern opacity-[0.03] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 px-3.5 py-1.5 rounded-lg border border-red-100">
              Directories
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Division Contact Desks</h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Reach out directly to specific offices for quicker query resolutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {contactDesks.map((desk, idx) => {
              const Icon = desk.icon;
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="p-6 sm:p-8 bg-white border border-slate-150 rounded-3xl shadow-xs space-y-5 hover:shadow-md transition-smooth flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-red-50 text-[#b0261b] rounded-xl flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900">{desk.title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">{desk.desc}</p>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100/80 space-y-2 text-xs font-bold text-slate-700">
                    {desk.phone && (
                      <div className="flex items-center text-slate-600">
                        <Phone className="w-4 h-4 text-[#b0261b] mr-2.5 shrink-0" />
                        <span>Phone: <a href={`tel:${desk.phone}`} className="hover:text-[#b0261b] hover:underline font-semibold">{desk.phone}</a></span>
                      </div>
                    )}
                    <div className="flex items-center text-slate-600">
                      <Mail className="w-4 h-4 text-[#b0261b] mr-2.5 shrink-0" />
                      <span>Email: <a href={`mailto:${desk.email}`} className="hover:text-[#b0261b] hover:underline font-semibold">{desk.email}</a></span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- CONNECT FORM PORTAL --- */}
      <section id="inquiry" ref={contactFormRef} className="py-24 bg-white border-b border-slate-150 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 px-3.5 py-1.5 rounded-lg border border-red-100">
              Contact Desk
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Submit Online Inquiry</h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Submit your request details directly into our registrar registry. We respond within 24-48 business hours.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-10 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form 
                  key="form"
                  onSubmit={handleFormSubmit} 
                  className="space-y-6 relative z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Full Name <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formValues.fullName}
                        onChange={handleInputChange}
                        placeholder="E.g., Nitin Sharma"
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs sm:text-sm text-slate-700 bg-white transition-smooth ${
                          formErrors.fullName ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.fullName && (
                        <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.fullName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Email Address <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formValues.email}
                        onChange={handleInputChange}
                        placeholder="nitin.sharma@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs sm:text-sm text-slate-700 bg-white transition-smooth ${
                          formErrors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Contact Number <span className="text-red-500 ml-1">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formValues.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs sm:text-sm text-slate-700 bg-white transition-smooth ${
                          formErrors.phone ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.phone && (
                        <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.phone}</p>
                      )}
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Inquiry Division Desk <span className="text-red-500 ml-1">*</span>
                      </label>
                      <select
                        name="subject"
                        value={formValues.subject}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-xs sm:text-sm text-slate-750 transition-smooth ${
                          formErrors.subject ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      >
                        <option value="">Select target desk...</option>
                        <option value="admissions">Admissions & Student Enrollment</option>
                        <option value="careers">Careers & Educational Vacancies</option>
                        <option value="alumni">Alumni Networking & Meetups</option>
                        <option value="admin">Central Administration & Trust queries</option>
                        <option value="other">General Feedback / Others</option>
                      </select>
                      {formErrors.subject && (
                        <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.subject}</p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Detailed Message / Query Details <span className="text-red-500 ml-1">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formValues.message}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Detail your request here. Include class/subject details if relevant..."
                      className={`w-full px-4 py-2.5 rounded-xl border outline-none text-xs sm:text-sm text-slate-700 bg-white transition-smooth resize-y ${
                        formErrors.message ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                      }`}
                    />
                    {formErrors.message && (
                      <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.message}</p>
                    )}
                  </div>

                  {/* Progress Indicator for sending */}
                  {isSubmitting && (
                    <div className="space-y-2 max-w-xs mx-auto">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                        <span>Transmitting Inquiry...</span>
                        <span>{submitProgress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#b0261b] h-full transition-smooth duration-150" style={{ width: `${submitProgress}%` }} />
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-[#b0261b] hover:bg-[#911f15] text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition-smooth disabled:opacity-55 disabled:cursor-not-allowed hover:scale-[1.01]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting Inquiry Registry...
                        </>
                      ) : (
                        "Submit Request"
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="text-center py-8 space-y-6 relative z-10"
                >
                  <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500 shadow-sm relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.15, stiffness: 200 }}
                    >
                      <CheckCircle2 className="w-12 h-12" />
                    </motion.div>
                    
                    {/* Decorative stars radiating */}
                    <div className="absolute top-1 right-1 text-[#D4AF37] animate-bounce"><Sparkles className="w-4 h-4" /></div>
                    <div className="absolute bottom-1 left-1 text-[#b0261b] animate-ping"><Sparkles className="w-3.5 h-3.5" /></div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900">Inquiry Submitted!</h3>
                    <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto font-medium">
                      Thank you, <span className="font-extrabold text-slate-800">{formValues.fullName}</span>. Your request regarding <span className="font-extrabold text-slate-850">
                        {formValues.subject === 'admissions' ? 'Admissions' : formValues.subject === 'careers' ? 'Careers' : formValues.subject === 'alumni' ? 'Alumni' : 'General Administrative Desk'}
                      </span> has been logged in our central register.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-2xl max-w-sm mx-auto space-y-2 text-left text-xs font-semibold text-slate-655">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Inquiry Ticket ID:</span>
                      <span className="text-[#b0261b]">IES-INQ-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Response Turnaround:</span>
                      <span>24 to 48 Business Hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Trust Helpline:</span>
                      <span>admin@ies.edu</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 border border-slate-200 hover:border-slate-350 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl transition-smooth"
                    >
                      Submit another query
                    </button>
                    <a
                      href="/"
                      className="px-6 py-2.5 bg-slate-950 hover:bg-slate-850 text-white text-xs font-bold uppercase tracking-wider rounded-xl text-center transition-smooth"
                    >
                      Return Home
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- GEOLOCATION MAP & TRANSIT INSTRUCTIONS --- */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Embedded Google Map */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-slate-200 shadow-md h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m12!1m3!1d3771.955352003143!2d72.845844375026!3d19.021688982171728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cedc71aaaaa9%3A0xfa9454306b18a17c!2sIndian%20Education%20Society!5e0!3m2!1sen!2sin!4v1716205000849!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IES Dadar Campus Location Map"
              />
            </div>

            {/* Transit Guide Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#b0261b] bg-red-50 px-3.5 py-1.5 rounded-lg border border-red-100">
                  Visitor Guide
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">Campus Directions</h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Important guidance for local visitors planning a physical visit to the central Dadar office.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "By Suburban Rail",
                    desc: "Dadar Central and Western station is the closest transit point (10-12 mins walking distance). Exit from Dadar East side and follow directions towards Ruia College / Hindu Colony."
                  },
                  {
                    title: "Key Landmarks",
                    desc: "Our central office campus is situated directly in the heart of Hindu Colony, opposite the Raja Shivaji Vidyalaya grounds, close to Ramnarain Ruia Autonomous College."
                  },
                  {
                    title: "Visitor Parking Notice",
                    desc: "Street parking in Dadar Hindu Colony is heavily restricted and subject to city rules. Visitors are strongly advised to utilize public transport or local taxi cabs."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-white p-4.5 rounded-2xl border border-slate-150 shadow-xs">
                    <Info className="w-5 h-5 text-[#b0261b] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
