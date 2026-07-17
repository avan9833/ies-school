"use client";
import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, BookOpen, Award, CheckCircle2, Phone, Mail, 
  MapPin, Clock, Users, Building2, HelpCircle, ImageIcon, Bell,
  Calendar, Send, CheckCircle, ShieldAlert, Sparkles, BookOpenCheck
} from 'lucide-react';

interface SchoolTheme {
  primaryText: string;
  heroGradient: string;
  badgeType: string;
  badgeMedium: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  iconWrapperBg: string;
  cardBorderHover: string;
  buttonText: string;
  bulletColor: string;
}

const themeMap: Record<string, { title: string; theme: SchoolTheme; phone: string; email: string }> = {
  "kg-balodyan": {
    title: "IES KG & Balodyan",
    phone: "+91 22 2419 9001",
    email: "kg.balodyan@ies.edu",
    theme: {
      primaryText: "text-[#751308]",
      heroGradient: "from-[#fffc05] via-[#ffcf05] to-[#751308]",
      badgeType: "bg-yellow-50 text-yellow-800 border-yellow-300/40",
      badgeMedium: "bg-red-50 text-red-800 border-red-200/50",
      accentBg: "bg-[#751308]",
      accentHoverBg: "hover:bg-[#5c0d05]",
      accentText: "text-[#751308]",
      iconWrapperBg: "bg-yellow-50 border-yellow-250/30 text-[#751308]",
      cardBorderHover: "hover:border-[#751308]/30",
      buttonText: "text-[#751308]",
      bulletColor: "text-[#751308]"
    }
  },
  "dhamdhere-primary": {
    title: "IES Padamakar Dhamdhere Primary",
    phone: "+91 22 2419 9002",
    email: "pdemp.primary@ies.edu",
    theme: {
      primaryText: "text-[#b0261b]",
      heroGradient: "from-[#b0261b] via-[#61150e] to-slate-950",
      badgeType: "bg-blue-50 text-blue-800 border-blue-200/50",
      badgeMedium: "bg-red-50 text-red-800 border-red-200/50",
      accentBg: "bg-[#b0261b]",
      accentHoverBg: "hover:bg-[#8c1e15]",
      accentText: "text-[#b0261b]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#b0261b]",
      cardBorderHover: "hover:border-[#b0261b]/30",
      buttonText: "text-[#b0261b]",
      bulletColor: "text-[#b0261b]"
    }
  },
  "patkar-primary": {
    title: "IES Patkar Guruji Primary",
    phone: "+91 22 2419 9003",
    email: "patkar.marathi@ies.edu",
    theme: {
      primaryText: "text-[#78350f]",
      heroGradient: "from-[#d97706] via-[#78350f] to-slate-955",
      badgeType: "bg-amber-50 text-amber-800 border-amber-200/50",
      badgeMedium: "bg-amber-100 text-amber-900 border-amber-300/40",
      accentBg: "bg-[#78350f]",
      accentHoverBg: "hover:bg-[#5c280a]",
      accentText: "text-[#78350f]",
      iconWrapperBg: "bg-amber-50 border-amber-100/60 text-[#78350f]",
      cardBorderHover: "hover:border-[#78350f]/30",
      buttonText: "text-[#78350f]",
      bulletColor: "text-[#78350f]"
    }
  },
  "vnsule": {
    title: "IES V N Sule Guruji Secondary",
    phone: "+91 22 2419 9004",
    email: "vnsule.secondary@ies.edu",
    theme: {
      primaryText: "text-[#963932]",
      heroGradient: "from-[#963932] via-[#5c221e] to-slate-950",
      badgeType: "bg-red-50 text-red-800 border-red-200/50",
      badgeMedium: "bg-slate-100 text-slate-800 border-slate-200",
      accentBg: "bg-[#963932]",
      accentHoverBg: "hover:bg-[#7a2e28]",
      accentText: "text-[#963932]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#963932]",
      cardBorderHover: "hover:border-[#963932]/30",
      buttonText: "text-[#963932]",
      bulletColor: "text-[#963932]"
    }
  },
  "raja-shivaji": {
    title: "IES Raja Shivaji Secondary",
    phone: "+91 22 2419 9005",
    email: "rsv.marathi@ies.edu",
    theme: {
      primaryText: "text-[#b0261b]",
      heroGradient: "from-[#b0261b] via-[#61150e] to-slate-950",
      badgeType: "bg-emerald-50 text-emerald-800 border-emerald-250/30",
      badgeMedium: "bg-red-50 text-red-800 border-red-200/50",
      accentBg: "bg-[#b0261b]",
      accentHoverBg: "hover:bg-[#8c1e15]",
      accentText: "text-[#b0261b]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#b0261b]",
      cardBorderHover: "hover:border-[#b0261b]/30",
      buttonText: "text-[#b0261b]",
      bulletColor: "text-[#b0261b]"
    }
  },
  "digambar-patkar": {
    title: "IES Digambar Patkar Secondary",
    phone: "+91 22 2419 9006",
    email: "dpv.marathi@ies.edu",
    theme: {
      primaryText: "text-[#963932]",
      heroGradient: "from-[#963932] via-[#5c221e] to-slate-950",
      badgeType: "bg-emerald-50 text-emerald-800 border-emerald-250/30",
      badgeMedium: "bg-orange-50 text-orange-800 border-orange-200/45",
      accentBg: "bg-[#963932]",
      accentHoverBg: "hover:bg-[#7a2e28]",
      accentText: "text-[#963932]",
      iconWrapperBg: "bg-red-50 border-red-100/60 text-[#963932]",
      cardBorderHover: "hover:border-[#963932]/30",
      buttonText: "text-[#963932]",
      bulletColor: "text-[#963932]"
    }
  }
};

export default function DynamicSubpageRouter() {
  const params = useParams();
  const slug = (params.slug as string) || "kg-balodyan";
  const subpage = (params.subpage as string) || "about";

  const config = themeMap[slug] || themeMap["kg-balodyan"];
  const { title, theme, phone, email } = config;

  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const getSubpageTitle = () => {
    switch (subpage) {
      case 'about': return "About School";
      case 'curriculum': return "School Curriculum";
      case 'infrastructure': return "Infrastructure & Facilities";
      case 'teaching-methods': return "Teaching Methodologies";
      case 'activities': return "School Activities";
      case 'gallery': return "Photo Gallery";
      case 'notice': return "Notice Board";
      case 'contact': return "Contact Us";
      default: return "Information Page";
    }
  };

  // Render different details based on target subpage
  const renderSubpageContent = () => {
    switch (subpage) {
      case 'about':
        return (
          <div className="space-y-12">
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold text-slate-800">Vision & Mission</h3>
              <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
                <div className="space-y-2">
                  <span className={`font-bold ${theme.accentText}`}>Our Vision:</span>
                  <p>To kindle curiosity, promote logical thinking, and build a joyful, ethical foundation for lifelong learning and personal excellence in our students.</p>
                </div>
                <div className="space-y-2">
                  <span className={`font-bold ${theme.accentText}`}>Our Mission:</span>
                  <p>Imparting holistic values and balanced curriculum instructions that nourish creative thinking, logical abilities, and physical growth in an encouraging layout.</p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold text-slate-800">School History</h3>
              <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {slug === 'kg-balodyan' ? (
                  "Indian Education Society started its Pre-Primary & Primary wings in Hindu Colony, Dadar in 1964. By 1975, the Pre-Primary (Kindergarten) division was separated and started functioning independently under the leadership of Smt. Sangeeta Suhas Patankar. The school has progressed immensely over the decades and currently runs morning and afternoon sessions designed to nurture toddler education."
                ) : (
                  "Established as part of IES's central educational vision in Dadar, this division has been a cornerstone of quality state board education in Hindu Colony, Mumbai. Over the decades, we have maintained a record of SSC board merit lists and regional athletics honors, preparing generations of students for professional careers."
                )}
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-4">
              <h3 className="text-xl font-bold text-slate-800">Administration & Faculty</h3>
              <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 text-xs sm:text-sm">
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center space-y-1">
                  <span className="font-black text-slate-800 block">Smt. Shamal C. Kalgutkar</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Headmistress / In-charge</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center space-y-1">
                  <span className="font-black text-slate-800 block">Senior Faculty Desk</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">12 Certified Teachers</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl text-center space-y-1">
                  <span className="font-black text-slate-800 block">Administrative Office</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">3 Staff Coordinators</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'curriculum':
        return (
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Academic Structure & Subjects</h3>
            <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
            
            <p className="text-slate-605 text-xs sm:text-sm leading-relaxed">
              We strictly follow guidelines prescribed by the state board, tailored to foster developmental competencies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                { title: "Languages & Phonics", desc: "Foundational vocabulary training, phonetics worksheets, oral recitations, and simple readings." },
                { title: "Mathematical Competency", desc: "Numbers recognition, basic arithmetic calculation, shapes matching, and logical worksheets." },
                { title: "Environmental & Social Studies", desc: "Basic flora & fauna studies, cleanliness principles, and local geographical mappings." },
                { title: "Art, Craft & Vocational Skills", desc: "Creative origami, canvas painting, paper craft modeling, and basic digital typing drills." }
              ].map((sub, idx) => (
                <div key={idx} className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-1">
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm flex items-center">
                    <BookOpenCheck className={`w-4.5 h-4.5 mr-2 shrink-0 ${theme.bulletColor}`} />
                    {sub.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{sub.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'infrastructure':
        return (
          <div className="bg-white border border-slate-205 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Physical Setup & Facilities</h3>
            <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              {[
                { name: "Smart Classrooms", icon: Building2, desc: "Each classroom is integrated with DLP projection systems for interactive video learning." },
                { name: "Computer Laboratory", icon: Users, desc: "Fully-functional desktops enabling basic computer literacy, drawing, and mathematics software training." },
                { name: "Vast Playground", icon: Award, desc: "Fenced outdoor ground with custom swings, sandpits, and athletic tracks for regular physical training." }
              ].map((infra, idx) => {
                const Icon = infra.icon;
                return (
                  <div key={idx} className="p-5 border border-slate-200 rounded-3xl hover:border-slate-350 transition-smooth space-y-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${theme.iconWrapperBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-xs sm:text-sm">{infra.name}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{infra.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'teaching-methods':
        return (
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Pedagogical Framework</h3>
            <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              <p>
                We move beyond the dry "chalk and blackboard" method by adopting modernized interactive models. Lessons are reinforced with multimedia presentations, projects, and practical field work.
              </p>
              <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl flex items-start space-x-3">
                <Sparkles className={`w-5 h-5 shrink-0 mt-0.5 ${theme.bulletColor}`} />
                <div>
                  <span className="font-bold text-slate-850 block">Child-Centric Focus</span>
                  <span className="text-xs text-slate-500">Every lesson is structured around age-appropriate active workshops, sensory materials, and regular class feedback loops to support diverse learning speeds.</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'activities':
        return (
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 font-medium text-xs sm:text-sm">
            <h3 className="text-xl font-serif font-bold text-slate-800">School Happenings & Events</h3>
            <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
            
            <div className="relative pl-6 border-l border-slate-200 space-y-6">
              {[
                { name: "Show and Tell Competitions", desc: "Encouraging early public speaking skills where pupils explain their favorite toys or books." },
                { name: "Clay Moulding Workshops", desc: "Enhancing fine motor skills and spatial planning through creative clay structures." },
                { name: "Ashadhi Ekadashi Celebrations", desc: "Traditional regional dances and custom rallies to nurture heritage awareness." }
              ].map((activity, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div className="absolute -left-[30px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border border-slate-350 flex items-center justify-center">
                    <span className={`w-1.5 h-1.5 rounded-full ${theme.accentBg}`} />
                  </div>
                  <h4 className="font-bold text-slate-805">{activity.name}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{activity.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="bg-white border border-slate-205 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Picture Archives</h3>
            <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { caption: "Spacious Classrooms", url: "https://www.ies.edu/images/campus/ies_rsv.jpg" },
                { caption: "Computer Lab Setup", url: "https://www.ies.edu/images/campus/modern.jpg" },
                { caption: "Outer Playground Desk", url: "https://www.ies.edu/images/campus/nes.jpg" },
                { caption: "Central Assembly Corridor", url: "https://www.ies.edu/images/campus/charkop.jpg" }
              ].map((img, idx) => (
                <div key={idx} className="group relative rounded-2xl overflow-hidden border border-slate-200 shadow-2xs">
                  <img src={img.url} alt={img.caption} className="w-full h-36 object-cover group-hover:scale-102 transition-smooth" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center p-3 text-center">
                    <span className="text-white text-[10px] font-bold uppercase tracking-wider">{img.caption}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'notice':
        return (
          <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${theme.iconWrapperBg}`}>
                <Bell className="w-5 h-5 animate-swing" />
              </div>
              <h3 className="text-xl font-bold text-slate-850">Recent Announcements</h3>
            </div>
            <div className={`w-12 h-1 rounded-full ${theme.accentBg}`} />
            <div className="space-y-4">
              {[
                { title: "Online Admission registration active for Academic Year 2026-27.", date: "July 02, 2026" },
                { title: "Inter-school Sports Tournament nominations and registration criteria.", date: "June 25, 2026" },
                { title: "Parent-Teacher Advisory meeting schedule and timings.", date: "May 18, 2026" }
              ].map((notice, idx) => (
                <div key={idx} className="p-4 border border-slate-100 rounded-2xl space-y-1 hover:border-slate-300 transition-smooth">
                  <span className="text-[9px] font-bold text-slate-400 flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {notice.date}
                  </span>
                  <h4 className="text-xs font-bold text-slate-800">{notice.title}</h4>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start font-medium text-xs sm:text-sm">
            {/* Form */}
            <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-2xs">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">Send Direct Message</h3>
                <p className="text-slate-500 text-xs">Reach out directly to the active division desk coordinator.</p>
              </div>

              {submitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-250 text-emerald-800 rounded-2xl flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Message sent successfully! We will get back to you soon.</span>
                </div>
              )}

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#963932] bg-white text-xs sm:text-sm font-medium transition-smooth"
                    placeholder="Enter name"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="email" className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#963932] bg-white text-xs sm:text-sm font-medium transition-smooth"
                    placeholder="Enter email"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="msg" className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Message</label>
                  <textarea
                    id="msg"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#963932] bg-white text-xs sm:text-sm font-medium transition-smooth"
                    placeholder="Enter message text"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 px-6 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-smooth shadow-sm flex items-center justify-center space-x-2 hover:scale-102 cursor-pointer ${theme.accentBg} ${theme.accentHoverBg}`}
                >
                  <span>Send enquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* School Office coordinates */}
            <div className="space-y-8">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">Desk Coordinates</h3>
                <p className="text-slate-500 text-xs">Direct coordinates of this specific division office.</p>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-2xs space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className={`w-5 h-5 shrink-0 mt-0.5 ${theme.bulletColor}`} />
                  <div>
                    <span className="font-bold text-slate-800 block text-xs uppercase tracking-wider">Location</span>
                    <p className="text-slate-500 text-xs mt-1 leading-relaxed">Raja Shivaji Vidyasankul Hindu Colony, Dadar East, Mumbai - 400014.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className={`w-5 h-5 shrink-0 mt-0.5 ${theme.bulletColor}`} />
                  <div>
                    <span className="font-bold text-slate-800 block text-xs uppercase tracking-wider">Hotline</span>
                    <p className="text-slate-500 text-xs mt-1">{phone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className={`w-5 h-5 shrink-0 mt-0.5 ${theme.bulletColor}`} />
                  <div>
                    <span className="font-bold text-slate-800 block text-xs uppercase tracking-wider">Email</span>
                    <p className="text-slate-500 text-xs mt-1">{email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center p-8 bg-white border border-slate-200 rounded-3xl shadow-xs space-y-4">
            <ShieldAlert className="w-12 h-12 mx-auto text-[#963932]" />
            <h3 className="text-xl font-bold text-slate-805">Page Section Under Review</h3>
            <p className="text-slate-500 text-xs">This details page is undergoing schedule updates.</p>
          </div>
        );
    }
  };

  return (
    <div className="pt-20 pb-16">
      {/* --- SUBPAGE HEADER --- */}
      <section className={`relative pt-16 pb-20 bg-gradient-to-br ${theme.heroGradient} text-white overflow-hidden shrink-0`}>
        {slug === 'kg-balodyan' && (
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white via-yellow-100 to-transparent" />
        )}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4 font-medium">
          <a
            href={`/campus/dadar-east/schools/${slug}`}
            className="inline-flex items-center space-x-2 text-xs font-bold text-[#D4AF37] hover:text-white transition-smooth border border-[#D4AF37]/30 hover:border-white/50 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xs cursor-pointer group mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to School Home</span>
          </a>

          <div className="flex flex-wrap justify-center gap-2">
            <span className={`px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${theme.badgeType}`}>
              {title}
            </span>
          </div>

          <h1 className={`text-3xl sm:text-4xl font-serif font-black tracking-tight leading-tight ${slug === 'kg-balodyan' ? 'text-slate-900' : 'text-white'}`}>
            {getSubpageTitle()}
          </h1>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto rounded-full mt-2" />
        </div>
      </section>

      {/* --- RENDERED DYNAMIC SUBPAGE BODY --- */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {renderSubpageContent()}
        </div>
      </section>
    </div>
  );
}
