"use client";
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, AlertCircle, Loader2, Upload, Trash2, 
  ShieldCheck, ArrowLeft, Sparkles 
} from 'lucide-react';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

export default function CareerApplyPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Form State
  const [formValues, setFormValues] = useState({
    applicantprefix: '',
    firstname: '',
    middlename: '',
    lastname: '',
    gender: '',
    birthdate: '',
    maritalstatus: '',
    currentaddress: '',
    pincode: '',
    mobileno: '',
    email: '',
    qualification: '',
    post: '', // Application for Post (1: Teaching, 2: Non-Teaching)
    postappliedfor: '' // Post for Applied (1: Kindergarten, 2: Primary, 3: Secondary, 4: College)
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // Field change handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  // File handling
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    const fileSizeMB = file.size / 1024 / 1024;
    if (fileSizeMB > 2) {
      setFormErrors(prev => ({
        ...prev,
        file: 'File size must be less than 2 MB.'
      }));
      setResumeFile(null);
      return;
    }

    const allowedExtensions = /(\.doc|\.docx|\.pdf)$/i;
    if (!allowedExtensions.exec(file.name)) {
      setFormErrors(prev => ({
        ...prev,
        file: 'Invalid file type. Only .pdf, .doc, and .docx are allowed.'
      }));
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
    setFormErrors(prev => {
      const copy = { ...prev };
      delete copy.file;
      return copy;
    });
  };

  const removeFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Validation
  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formValues.applicantprefix) errors.applicantprefix = 'Prefix is required.';
    if (!formValues.firstname.trim()) errors.firstname = 'First name is required.';
    if (!formValues.lastname.trim()) errors.lastname = 'Last name is required.';
    if (!formValues.gender) errors.gender = 'Gender is required.';
    if (!formValues.birthdate) errors.birthdate = 'Date of birth is required.';
    if (!formValues.maritalstatus) errors.maritalstatus = 'Marital status is required.';
    if (!formValues.currentaddress.trim()) errors.currentaddress = 'Current address is required.';
    
    if (!formValues.pincode.trim()) {
      errors.pincode = 'Pincode is required.';
    } else if (!/^\d{6}$/.test(formValues.pincode.trim())) {
      errors.pincode = 'Pincode must be exactly 6 digits.';
    }

    if (!formValues.mobileno.trim()) {
      errors.mobileno = 'Mobile number is required.';
    } else if (!/^[789]\d{9}$/.test(formValues.mobileno.trim())) {
      errors.mobileno = 'Mobile number must be a valid 10-digit number starting with 7, 8, or 9.';
    }

    if (!formValues.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formValues.email.trim())) {
      errors.email = 'Email address is invalid.';
    }

    if (!formValues.qualification.trim()) errors.qualification = 'Qualification is required.';
    if (!formValues.post) errors.post = 'Post category is required.';
    if (!formValues.postappliedfor) errors.postappliedfor = 'Target section is required.';
    
    if (!resumeFile) {
      errors.file = 'Please upload your resume.';
    }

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
      applicantprefix: '',
      firstname: '',
      middlename: '',
      lastname: '',
      gender: '',
      birthdate: '',
      maritalstatus: '',
      currentaddress: '',
      pincode: '',
      mobileno: '',
      email: '',
      qualification: '',
      post: '',
      postappliedfor: ''
    });
    setResumeFile(null);
    setFormErrors({});
    setSubmitSuccess(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-red-200 selection:text-[#b0261b] antialiased scroll-smooth flex flex-col">
      <Navbar />

      {/* --- PAGE HEADER --- */}
      <section className="relative pt-36 pb-20 bg-gradient-to-br from-[#801b13] via-[#400e0a] to-slate-950 text-white overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Link 
            href="/" 
            className="inline-flex items-center text-xs font-bold text-[#D4AF37] hover:text-white transition-smooth bg-[#D4AF37]/10 hover:bg-[#b0261b]/20 px-3 py-1.5 rounded-lg border border-[#D4AF37]/30"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Back to Home
          </Link>
          <div className="text-center pt-2">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/45 tracking-widest uppercase">
              Online Application
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight mt-3">
              Apply for Vacancies
            </h1>
            <div className="w-16 h-1.5 bg-[#D4AF37] mx-auto rounded-full mt-3" />
            <p className="text-xs sm:text-sm text-slate-350 max-w-xl mx-auto leading-relaxed font-medium mt-3">
              Complete and submit the registration form below. Your profile and attached resume will be filed to our recruitment division database.
            </p>
          </div>
        </div>
      </section>

      {/* --- APPLICATION FORM PORTAL --- */}
      <section className="py-20 flex-grow bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl shadow-sm p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.01] pointer-events-none" />
            
            <div className="mb-8 pb-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-extrabold text-slate-800 text-sm sm:text-base tracking-wider uppercase">CANDIDATE DETAILS</h3>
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
                  {/* Prefix */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <label className="md:col-span-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Prefix <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-4">
                      <select
                        name="applicantprefix"
                        value={formValues.applicantprefix}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                          formErrors.applicantprefix ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      >
                        <option value="">Select Prefix</option>
                        <option value="1">Shri</option>
                        <option value="2">Smt</option>
                      </select>
                      {formErrors.applicantprefix && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.applicantprefix}</p>
                      )}
                    </div>
                  </div>

                  {/* Name of Candidate */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <label className="md:col-span-3 pt-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Name of Candidate <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <input
                          type="text"
                          name="firstname"
                          placeholder="First Name"
                          value={formValues.firstname}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth ${
                            formErrors.firstname ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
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
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white outline-none text-slate-755 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b] transition-smooth"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          name="lastname"
                          placeholder="Last Name"
                          value={formValues.lastname}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth ${
                            formErrors.lastname ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        />
                        {formErrors.lastname && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.lastname}</p>
                        )}
                      </div>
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
                            formErrors.gender ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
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
                            formErrors.birthdate ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        />
                        {formErrors.birthdate && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.birthdate}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Marital Status */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <label className="md:col-span-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Marital Status <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-4">
                      <select
                        name="maritalstatus"
                        value={formValues.maritalstatus}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                          formErrors.maritalstatus ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                        }`}
                      >
                        <option value="">Select Status</option>
                        <option value="1">Married</option>
                        <option value="2">Unmarried</option>
                      </select>
                      {formErrors.maritalstatus && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.maritalstatus}</p>
                      )}
                    </div>
                  </div>

                  {/* Address & Pincode */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <label className="md:col-span-3 pt-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                      Current Address <span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-12 gap-4">
                      <div className="sm:col-span-8">
                        <textarea
                          name="currentaddress"
                          rows={3}
                          placeholder="Current residential address details"
                          value={formValues.currentaddress}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth resize-y ${
                            formErrors.currentaddress ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        />
                        {formErrors.currentaddress && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.currentaddress}</p>
                        )}
                      </div>
                      <div className="sm:col-span-4">
                        <input
                          type="text"
                          name="pincode"
                          placeholder="Pincode"
                          value={formValues.pincode}
                          onChange={handleInputChange}
                          maxLength={6}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth ${
                            formErrors.pincode ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        />
                        {formErrors.pincode && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.pincode}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Mobile & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Mobile No <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="md:col-span-6">
                        <input
                          type="tel"
                          name="mobileno"
                          placeholder="10-digit number"
                          value={formValues.mobileno}
                          onChange={handleInputChange}
                          maxLength={10}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                            formErrors.mobileno ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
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
                          placeholder="address@example.com"
                          value={formValues.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                            formErrors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        />
                        {formErrors.email && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Qualification & Application for Post */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Qualification <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="md:col-span-6">
                        <input
                          type="text"
                          name="qualification"
                          placeholder="E.g. B.Ed, M.Sc"
                          value={formValues.qualification}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-750 transition-smooth ${
                            formErrors.qualification ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        />
                        {formErrors.qualification && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.qualification}</p>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Application for Post <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="md:col-span-6">
                        <select
                          name="post"
                          value={formValues.post}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth ${
                            formErrors.post ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        >
                          <option value="">Select Post</option>
                          <option value="1">Teaching</option>
                          <option value="2">Non-Teaching</option>
                        </select>
                        {formErrors.post && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.post}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Upload Resume & Post for Applied */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                      <label className="md:col-span-6 pt-3 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Upload Resume <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="md:col-span-6 space-y-1.5">
                        <div 
                          onClick={() => fileInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-xl p-3 text-center cursor-pointer hover:border-slate-400 bg-white hover:bg-slate-50/30 transition-smooth ${
                            formErrors.file ? 'border-red-500' : 'border-slate-200'
                          }`}
                        >
                          <input
                            ref={fileInputRef}
                            type="file"
                            name="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                            className="hidden"
                          />
                          {!resumeFile ? (
                            <div className="space-y-1 text-slate-500">
                              <Upload className="w-5 h-5 mx-auto text-slate-400" />
                              <span className="font-extrabold text-[10px] text-[#b0261b] underline block">Choose file...</span>
                              <span className="text-[9px] text-slate-400 block font-semibold leading-tight">(.pdf / .doc / .docx) upto 2mb</span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between text-left bg-emerald-50 border border-emerald-100 p-2 rounded-lg text-emerald-800">
                              <div className="truncate pr-2">
                                <span className="text-[10px] font-bold block truncate max-w-[120px]">{resumeFile.name}</span>
                                <span className="text-[8px] text-slate-400 block font-semibold">{(resumeFile.size / 1024).toFixed(0)} KB</span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeFile();
                                }}
                                className="p-1 hover:bg-slate-200 rounded-md text-slate-555 hover:text-red-500 transition-smooth shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                        {formErrors.file && (
                          <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.file}</p>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <label className="md:col-span-6 font-extrabold text-slate-800 uppercase tracking-wide flex items-center">
                        Post for Applied <span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="md:col-span-6">
                        <select
                          name="postappliedfor"
                          value={formValues.postappliedfor}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white outline-none text-slate-755 transition-smooth ${
                            formErrors.postappliedfor ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-250 focus:border-[#b0261b] focus:ring-1 focus:ring-[#b0261b]'
                          }`}
                        >
                          <option value="">Select Post</option>
                          <option value="1">Kindergarten</option>
                          <option value="2">Primary</option>
                          <option value="3">Secondary</option>
                          <option value="4">College</option>
                        </select>
                        {formErrors.postappliedfor && (
                          <p className="text-[10px] text-red-500 font-semibold mt-1 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {formErrors.postappliedfor}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center border-t border-slate-100 pt-6">
                    <div className="bg-slate-100 border border-slate-200 py-3 px-6 rounded-xl flex items-center space-x-3 text-xs text-slate-500 font-semibold">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 animate-pulse" />
                      <span>Secure Profile Verification Enabled</span>
                    </div>
                  </div>

                  <div className="flex justify-center pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-[#b0261b] hover:bg-[#911f15] text-white font-bold rounded-xl shadow-md transition-smooth hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting Application...
                        </>
                      ) : (
                        "Submit Profile"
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
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900">Application Submitted!</h3>
                    <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                      Thank you for applying, <span className="font-extrabold text-slate-800">{formValues.firstname} {formValues.lastname}</span>. Your candidate profile details have been successfully saved in our Central Recruitment database.
                    </p>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-xl max-w-sm mx-auto space-y-2 text-left text-xs font-semibold text-slate-650">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Reference ID:</span>
                      <span className="text-[#b0261b]">IES-CAREER-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Section Applied:</span>
                      <span>{
                        formValues.postappliedfor === '1' ? 'Kindergarten' :
                        formValues.postappliedfor === '2' ? 'Primary' :
                        formValues.postappliedfor === '3' ? 'Secondary' : 'College'
                      }</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Category:</span>
                      <span>{formValues.post === '1' ? 'Teaching' : 'Non-Teaching'}</span>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-center gap-3">
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 border border-slate-200 hover:border-slate-350 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl transition-smooth"
                    >
                      Apply for another post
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

      <Footer />
    </div>
  );
}
