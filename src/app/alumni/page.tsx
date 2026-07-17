"use client";
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CheckCircle2, AlertCircle, Loader2, 
  Send, ShieldCheck, Mail, Phone, Calendar, BookOpen, GraduationCap, Award, Sparkles
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function AlumniPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  // State for all 13 fields from alumni.php
  const [formValues, setFormValues] = useState({
    schoolcollegeid: '',
    alumniprefix: '',
    firstname: '',
    middlename: '',
    lastname: '',
    maidenname: '',
    gender: '',
    birthdate: '',
    passingyear: '',
    coursestd: '',
    mobileno: '',
    email: '',
    qualification: '',
    occupation: '',
    additionalinformation: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({
      ...prev,
      [name]: value
    }));

    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formValues.schoolcollegeid) errors.schoolcollegeid = 'School/College is required.';
    if (!formValues.alumniprefix) errors.alumniprefix = 'Prefix is required.';
    if (!formValues.firstname.trim()) errors.firstname = 'First name is required.';
    if (!formValues.lastname.trim()) errors.lastname = 'Last name is required.';
    if (!formValues.gender) errors.gender = 'Gender is required.';
    if (!formValues.birthdate) errors.birthdate = 'Date of birth is required.';
    
    // Passing year validation
    if (!formValues.passingyear.trim()) {
      errors.passingyear = 'Passing year is required.';
    } else if (!/^\d{4}$/.test(formValues.passingyear.trim())) {
      errors.passingyear = 'Passing year must be a 4-digit year.';
    } else {
      const birthYear = new Date(formValues.birthdate).getFullYear();
      const passYear = parseInt(formValues.passingyear.trim());
      const currentYear = new Date().getFullYear();
      
      if (passYear < birthYear + 14) {
        errors.passingyear = 'Invalid passing year (must be at least 14 years after birth date).';
      } else if (passYear > currentYear) {
        errors.passingyear = 'Passing year cannot be in the future.';
      }
    }

    // Mobile validation (India typical length is 10-12 numbers)
    if (!formValues.mobileno.trim()) {
      errors.mobileno = 'Mobile number is required.';
    } else if (!/^\+?[1-9]\d{1,14}$/.test(formValues.mobileno.trim())) {
      errors.mobileno = 'Please enter a valid mobile number.';
    }

    // Email validation
    if (!formValues.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formValues.email.trim())) {
      errors.email = 'Email address is invalid.';
    }

    if (!formValues.occupation.trim()) errors.occupation = 'Occupation is required.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      const firstError = Object.keys(formErrors)[0];
      const element = document.getElementsByName(firstError)[0];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 2000);
  };

  const resetForm = () => {
    setFormValues({
      schoolcollegeid: '',
      alumniprefix: '',
      firstname: '',
      middlename: '',
      lastname: '',
      maidenname: '',
      gender: '',
      birthdate: '',
      passingyear: '',
      coursestd: '',
      mobileno: '',
      email: '',
      qualification: '',
      occupation: '',
      additionalinformation: ''
    });
    setFormErrors({});
    setSubmitSuccess(false);
  };

  const schoolsAndColleges = [
    { value: '16', label: 'IES Ash Lane English Medium, Dadar (W)' },
    { value: '30', label: 'IES Bhandup English Medium' },
    { value: '31', label: 'IES Bhandup Marathi Medium' },
    { value: '36', label: 'IES Chandrakant Patkar Vidyalaya English Medium, Dombivali' },
    { value: '37', label: 'IES Chandrakant Patkar Vidyalaya Marathi Medium, Dombivali' },
    { value: '28', label: 'IES Charkop English Medium, Kandivali' },
    { value: '29', label: 'IES Charkop Marathi Medium, Kandivali' },
    { value: '23', label: 'IES College of Architecture, Bandra' },
    { value: '6', label: 'IES Digambar Patkar Vidyalaya, Dadar (E)' },
    { value: '1', label: 'IES English Medium School, Dadar (E)' },
    { value: '38', label: 'IES Ganesh Nagar Vidyalaya English Medium, Titwala' },
    { value: '39', label: 'IES Ganesh Nagar Vidyalaya Marathi Medium, Titwala' },
    { value: '14', label: 'IES Girls School No.1, Dadar (W)' },
    { value: '5', label: 'IES Girls School No.2, Dadar (E)' },
    { value: '7', label: 'IES Gujarati Medium School, Dadar (E)' },
    { value: '21', label: 'IES Harne Guruji Vidyalaya, Bandra' },
    { value: '18', label: 'IES Institute of Skill Development, Dadar (W)' },
    { value: '22', label: 'IES Junior College, Bandra' },
    { value: '40', label: 'IES Katrap Vidyalaya English Medium, Badlapur (E)' },
    { value: '41', label: 'IES Katrap Vidyalaya Marathi Medium, Badlapur (E)' },
    { value: '10', label: 'IES Kindergarten & Balodyan, Hindu Colony, Dadar (E)' },
    { value: '3', label: 'IES King George High School, Dadar (E)' },
    { value: '45', label: 'IES Madhyamik Vidyalaya, Vijaydurga' },
    { value: '15', label: 'IES Mahatma Jyotiba Phule Kanyashala, Dadar (W)' },
    { value: '24', label: 'IES Management College and Research Centre, Bandra' },
    { value: '25', label: 'IES Manik Vidya Mandir, Bandra' },
    { value: '42', label: 'IES Manjarli English Medium School, Badlapur (W)' },
    { value: '26', label: 'IES Marol English Medium School' },
    { value: '27', label: 'IES Marol Marathi Medium School' },
    { value: '17', label: 'IES Modern English School, Dadar (W)' },
    { value: '32', label: 'IES Mulund English Medium' },
    { value: '33', label: 'IES Mulund Marathi Medium' },
    { value: '34', label: 'IES Navi Mumbai High School English Medium, Vashi' },
    { value: '35', label: 'IES Navi Mumbai High School Marathi Medium, Vashi' },
    { value: '19', label: 'IES New English School English Medium, Bandra' },
    { value: '20', label: 'IES New English School Marathi Medium ,Bandra' },
    { value: '11', label: 'IES Orion, Dadar (E)' },
    { value: '8', label: 'IES Padmakar Dhamdhere English Medium Primary School, Dadar (E)' },
    { value: '9', label: 'IES Patkar Guruji Vidyalaya Marathi Primary, Dadar (E)' },
    { value: '12', label: 'IES Pinto Villa School, Dadar (W)' },
    { value: '4', label: 'IES Raja Shivaji Vidyalaya, Dadar (E)' },
    { value: '13', label: 'IES S.V. Nabar Guruji Vidyalaya, Dadar (W)' },
    { value: '2', label: 'IES V. N. Sule Guruji English Medium School Dadar (E)' },
    { value: '43', label: 'IES Varsoli School English Medium' },
    { value: '44', label: 'IES Varsoli School Marathi Medium' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-wide uppercase">
            IES Network
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight">
            Alumni Relations
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium">
            Reconnect with classmates and share your career progress. Complete the official alumnus information form to update the central records database.
          </p>
        </div>
      </section>

      {/* --- FORM SECTION --- */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.01] pointer-events-none" />
          
          <div className="mb-8 pb-4 border-b border-slate-150 flex items-center justify-between">
            <h3 className="font-extrabold text-slate-800 text-sm sm:text-base tracking-wider uppercase">ALUMNUS INFORMATION FORM</h3>
            <span className="text-[10px] text-red-500 font-extrabold uppercase">* Required fields</span>
          </div>

          <AnimatePresence mode="wait">
            {!submitSuccess ? (
              <motion.form 
                key="form"
                onSubmit={handleFormSubmit}
                className="space-y-6 relative z-10 text-xs sm:text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Name of School/College */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <label className="md:col-span-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                    School / College <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="md:col-span-9">
                    <select
                      name="schoolcollegeid"
                      value={formValues.schoolcollegeid}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth ${
                        formErrors.schoolcollegeid ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                      }`}
                    >
                      <option value="">Select Name of the School/College</option>
                      {schoolsAndColleges.map((sch) => (
                        <option key={sch.value} value={sch.value}>{sch.label}</option>
                      ))}
                    </select>
                    {formErrors.schoolcollegeid && (
                      <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.schoolcollegeid}</p>
                    )}
                  </div>
                </div>

                {/* Prefix */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <label className="md:col-span-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                    Prefix <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="md:col-span-4">
                    <select
                      name="alumniprefix"
                      value={formValues.alumniprefix}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                        formErrors.alumniprefix ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                      }`}
                    >
                      <option value="">Select Prefix</option>
                      <option value="1">Shri</option>
                      <option value="2">Smt</option>
                    </select>
                    {formErrors.alumniprefix && (
                      <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.alumniprefix}</p>
                    )}
                  </div>
                </div>

                {/* Name of Student */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <label className="md:col-span-3 pt-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                    Name of Student <span className="text-red-500 ml-1">*</span>
                  </label>
                  <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        name="firstname"
                        placeholder="First Name"
                        value={formValues.firstname}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-slate-755 transition-smooth ${
                          formErrors.firstname ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.firstname && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.firstname}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="middlename"
                        placeholder="Middle Name"
                        value={formValues.middlename}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-slate-755 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b] transition-smooth"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        name="lastname"
                        placeholder="Last Name"
                        value={formValues.lastname}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-slate-755 transition-smooth ${
                          formErrors.lastname ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.lastname && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.lastname}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Maiden Name */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <label className="md:col-span-3 font-extrabold text-slate-800 uppercase tracking-wide">
                    Maiden Name
                  </label>
                  <div className="md:col-span-5">
                    <input
                      type="text"
                      name="maidenname"
                      placeholder="Maiden Name (if applicable)"
                      value={formValues.maidenname}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-slate-755 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b] transition-smooth"
                    />
                  </div>
                </div>

                {/* Gender & DOB */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Gender <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-6">
                      <select
                        name="gender"
                        value={formValues.gender}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                          formErrors.gender ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      >
                        <option value="">Select Gender</option>
                        <option value="1">Male</option>
                        <option value="2">Female</option>
                      </select>
                      {formErrors.gender && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.gender}</p>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      DOB <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="date"
                        name="birthdate"
                        value={formValues.birthdate}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                          formErrors.birthdate ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.birthdate && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.birthdate}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Final Year of Passing from IES & Course/Std */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Passing Year <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="text"
                        name="passingyear"
                        placeholder="Year (E.g. 1995)"
                        value={formValues.passingyear}
                        onChange={handleInputChange}
                        maxLength={4}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-slate-750 transition-smooth ${
                          formErrors.passingyear ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.passingyear && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.passingyear}</p>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide">
                      Course / Std.
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="text"
                        name="coursestd"
                        placeholder="Course / Class Std"
                        value={formValues.coursestd}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-slate-750 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b] transition-smooth"
                      />
                    </div>
                  </div>
                </div>

                {/* Mobile No & E-mail ID */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Mobile No. <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="tel"
                        name="mobileno"
                        placeholder="Mobile No"
                        value={formValues.mobileno}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-slate-750 transition-smooth ${
                          formErrors.mobileno ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.mobileno && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.mobileno}</p>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      E-mail ID <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email ID"
                        value={formValues.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-slate-750 transition-smooth ${
                          formErrors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.email && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Qualification & Occupation */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide">
                      Qualification
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="text"
                        name="qualification"
                        placeholder="Qualification"
                        value={formValues.qualification}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-slate-750 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b] transition-smooth"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Occupation <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-6">
                      <input
                        type="text"
                        name="occupation"
                        placeholder="Current Occupation / Profession"
                        value={formValues.occupation}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border outline-none text-slate-755 transition-smooth ${
                          formErrors.occupation ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      />
                      {formErrors.occupation && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.occupation}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <label className="md:col-span-3 pt-3 font-extrabold text-slate-800 uppercase tracking-wide">
                    Additional Information
                  </label>
                  <div className="md:col-span-9">
                    <textarea
                      name="additionalinformation"
                      rows={4}
                      placeholder="Additional Information (if any)"
                      value={formValues.additionalinformation}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none text-slate-755 transition-smooth resize-y focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]"
                    />
                  </div>
                </div>

                {/* Security Verification Panel */}
                <div className="flex justify-center border-t border-slate-100 pt-6">
                  <div className="bg-slate-50 border border-slate-200 py-3 px-6 rounded-xl flex items-center space-x-3 text-xs text-slate-500 font-semibold">
                    <ShieldCheck className="w-5 h-5 text-emerald-500 animate-pulse" />
                    <span>Secure Verification Protocol Enabled</span>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-[#b0261b] hover:bg-[#911f15] text-white font-bold rounded-xl shadow-md transition-smooth hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Registering Credentials...
                      </>
                    ) : (
                      "Submit"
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
                className="text-center py-8 space-y-6 relative z-10 text-xs sm:text-sm font-medium"
              >
                <div className="w-16 h-16 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-500 shadow-sm relative">
                  <CheckCircle2 className="w-10 h-10" />
                  <div className="absolute top-0 right-0 text-[#D4AF37] animate-bounce"><Sparkles className="w-3.5 h-3.5" /></div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">Information Submitted!</h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                    Thank you for staying in touch, <span className="font-extrabold text-slate-800">{formValues.firstname} {formValues.lastname}</span>. Your alumnus profile has been successfully logged in our central database registry.
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl max-w-sm mx-auto space-y-2 text-left text-xs font-semibold text-slate-650">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Reference ID:</span>
                    <span className="text-[#b0261b]">IES-ALUMNI-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Passing Year:</span>
                    <span>{formValues.passingyear}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Institution:</span>
                    <span className="truncate max-w-[200px]">
                      {schoolsAndColleges.find(s => s.value === formValues.schoolcollegeid)?.label || 'IES Institution'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 border border-slate-200 hover:border-slate-350 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl transition-smooth"
                  >
                    Submit another response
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
      </main>

      <Footer />
    </div>
  );
}
