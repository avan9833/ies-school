"use client";
import React from 'react';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, Clock, Users, BookOpen, Award, CheckCircle2, 
  MapPin, Phone, Mail, GraduationCap, ArrowRight, ShieldAlert 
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

interface SchoolData {
  title: string;
  type: string;
  medium: string;
  grades: string;
  timings: string;
  intake: string;
  vision: string;
  desc: string;
  curriculum: string[];
  features: string[];
  contactEmail: string;
  contactPhone: string;
  theme: SchoolTheme;
}

const schoolsMap: Record<string, SchoolData> = {
  "kg-balodyan": {
    title: "IES KG & Balodyan",
    type: "Pre-Primary",
    medium: "English",
    grades: "Nursery, Junior KG & Senior KG",
    timings: "9:00 AM - 12:30 PM",
    intake: "120 Seats annually",
    vision: "To kindle curiosity and build a joyful foundation for lifelong learning.",
    desc: "IES KG & Balodyan is a nurturing and playful early-childhood learning center. We focus on natural child development using the play-way method, integrating storytelling, music, arts, and interactive games to spark cognitive curiosity and build early motor skills.",
    curriculum: [
      "Alphabet & early phonics foundation",
      "Numeracy & logical matching games",
      "Motor skill activities (clay modeling, paper folding)",
      "Storytelling, action songs, and puppet theater",
      "Basic environmental awareness & social behavior"
    ],
    features: [
      "Specially designed colorful playrooms",
      "Safe, soft outdoor play areas",
      "Audio-visual interactive learning screens",
      "Trained, child-friendly teachers and support staff"
    ],
    contactEmail: "kg.balodyan@ies.edu",
    contactPhone: "+91 22 2419 9001",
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
    title: "IES Padamakar Dhamdhere English Medium Primary School",
    type: "Primary",
    medium: "English",
    grades: "Grade 1 to Grade 4",
    timings: "8:00 AM - 1:30 PM",
    intake: "200 Seats annually",
    vision: "Nurturing creative minds and strong moral character from the early academic years.",
    desc: "Our primary division focuses on cultivating foundational competencies in core subject areas (English, Maths, and EVS) while introducing students to information technology and physical development. The school strives to create an active, encouraging environment that promotes values and creative expression.",
    curriculum: [
      "English Literature & Grammar focus",
      "Elementary Mathematics & Arithmetic",
      "Environmental Studies (EVS)",
      "Basic computer usage & digital paint",
      "Conversational Hindi & regional language study"
    ],
    features: [
      "State-of-the-art primary classrooms",
      "Junior computer training desk",
      "Co-curricular music & arts programs",
      "Comprehensive child safety protocols"
    ],
    contactEmail: "pdemp.primary@ies.edu",
    contactPhone: "+91 22 2419 9002",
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
    title: "IES Patkar Guruji Vidyalaya Marathi Primary School",
    type: "Primary",
    medium: "Marathi",
    grades: "Grade 1 to Grade 4",
    timings: "1:00 PM - 5:30 PM",
    intake: "150 Seats annually",
    vision: "Deeply rooted cultural values blended with modern scientific primary instruction.",
    desc: "IES Patkar Guruji Vidyalaya delivers the standard state curriculum in Marathi medium, emphasizing high academic excellence alongside deep cultural values. The school fosters character building and a strong sense of identity, preparing students smoothly for secondary education.",
    curriculum: [
      "Marathi Literature & advanced grammar",
      "Mathematics & daily calculations",
      "Environmental Science (EVS)",
      "Physical training & regional folk arts",
      "Introductory English language basics"
    ],
    features: [
      "Dedicated Marathi reference library",
      "Traditional gymnastics (Malkhamb) & outdoor games",
      "Smart boards for visual learning",
      "Active parent-teacher association"
    ],
    contactEmail: "patkar.marathi@ies.edu",
    contactPhone: "+91 22 2419 9003",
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
    title: "IES V N Sule Guruji English Medium Secondary School",
    type: "Secondary",
    medium: "English",
    grades: "Grade 5 to Grade 10 (SSC Board)",
    timings: "7:30 AM - 12:30 PM",
    intake: "320 Seats annually",
    vision: "Academic merit coupled with leadership character and outstanding sportsmanship.",
    desc: "IES V N Sule Guruji is one of the most prestigious secondary schools in Mumbai. Known for consistently producing top merit holders in the SSC board examinations, it also houses a world-renowned school cricket program that has produced numerous national and international sports stars.",
    curriculum: [
      "Comprehensive English & English literature",
      "Algebra, Geometry & Higher Mathematics",
      "Physics, Chemistry & Biology laboratory experiments",
      "Information & Communication Technology (ICT)",
      "Trilingual studies: Hindi, Sanskrit, or Marathi optionals"
    ],
    features: [
      "Advanced Science and Computer labs",
      "Professional cricket coaching academies and pitch",
      "National Cadet Corps (NCC) & Scout/Guide units",
      "Interactive digital smart classes"
    ],
    contactEmail: "vnsule.secondary@ies.edu",
    contactPhone: "+91 22 2419 9004",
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
    title: "IES Raja Shivaji Vidyalaya Marathi Secondary School",
    type: "Secondary",
    medium: "Marathi",
    grades: "Grade 5 to Grade 10 (SSC Board)",
    timings: "12:45 PM - 5:45 PM",
    intake: "240 Seats annually",
    vision: "Empowering state board scholars with knowledge and self-reliance in their native tongue.",
    desc: "As the namesake school of the campus, IES Raja Shivaji Vidyalaya provides high-fidelity Marathi medium instruction for secondary students. The school balances academic excellence under the SSC board with professional arts, theatre, and sports, creating highly confident, self-reliant graduates.",
    curriculum: [
      "Advanced Marathi prose, poetry & history",
      "General Science & Mathematics",
      "Social Sciences (History, Civics & Geography)",
      "ICT skills & computer programming basics",
      "English language training for global compatibility"
    ],
    features: [
      "Spacious physics & chemistry laboratories",
      "Famous Marathi dramatics & debate coaching",
      "Heritage assembly hall",
      "Scholarship guidance programs"
    ],
    contactEmail: "rsv.marathi@ies.edu",
    contactPhone: "+91 22 2419 9005",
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
    title: "IES Digambar Patkar Vidyalaya Marathi Secondary School",
    type: "Secondary",
    medium: "Marathi",
    grades: "Grade 5 to Grade 10 (SSC Board)",
    timings: "12:45 PM - 5:45 PM",
    intake: "200 Seats annually",
    vision: "Holistic growth that creates socially responsible and academically competent individuals.",
    desc: "IES Digambar Patkar Vidyalaya is dedicated to the social and academic development of secondary pupils. We blend traditional values with technology resources. The school focuses on building self-discipline, civic values, and environmental responsibility alongside standard SSC academics.",
    curriculum: [
      "Marathi Literature & regional culture studies",
      "General Science & Mathematics",
      "Social Sciences & Civic education",
      "ICT literacy & digital applications",
      "Physical education, Yoga & Sports training"
    ],
    features: [
      "Eco-club & green campus initiatives",
      "Yoga & meditation guidance program",
      "Modern computer training center",
      "Career counseling panels for graduating SSC batches"
    ],
    contactEmail: "dpv.marathi@ies.edu",
    contactPhone: "+91 22 2419 9006",
    theme: {
      primaryText: "text-[#963932]",
      heroGradient: "from-[#963932] via-[#5c221e] to-slate-950",
      badgeType: "bg-emerald-50 text-emerald-800 border-emerald-250/30",
      badgeMedium: "bg-orange-50 text-orange-850 border-orange-200/40",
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

export default function SchoolPortalPage() {
  const params = useParams();
  const slug = params.slug as string;
  const school = schoolsMap[slug];

  if (!school) {
    return (
      <div className="pt-20 min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-md w-full text-center p-8 bg-white border border-slate-200 rounded-3xl shadow-xl space-y-6">
          <ShieldAlert className="w-16 h-16 mx-auto text-[#963932]" />
          <h2 className="text-2xl font-serif font-extrabold text-slate-800">School Page Not Found</h2>
          <p className="text-slate-550 text-xs sm:text-sm font-medium">
            The page you are trying to access does not exist or may have been relocated.
          </p>
          <a
            href="/campus/dadar-east"
            className="w-full inline-flex items-center justify-center py-3 bg-[#963932] hover:bg-[#802f28] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-smooth shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            <span>Return to Dadar East Campus Hub</span>
          </a>
        </div>
      </div>
    );
  }

  const { theme } = school;

  return (
    <div className="pt-20 pb-16">
      {/* --- HERO HEADER --- */}
      <section className={`relative pt-16 pb-24 bg-gradient-to-br ${theme.heroGradient} text-white overflow-hidden shrink-0`}>
        {slug === 'kg-balodyan' && (
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white via-yellow-100 to-transparent" />
        )}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-16 -left-16 w-80 h-80 bg-red-950/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
            {/* Back to Campus Directory Link */}
            <a 
              href="/campus/dadar-east" 
              className="inline-flex items-center space-x-2 text-xs font-bold text-[#D4AF37] hover:text-white transition-smooth border border-[#D4AF37]/30 hover:border-white/50 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xs cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Campus Hub</span>
            </a>

            <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black border tracking-widest uppercase ${theme.badgeType}`}>
              Division Portal
            </span>
            
            <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight ${slug === 'kg-balodyan' ? 'text-slate-900 drop-shadow-sm' : 'text-white'}`}>
              {school.title}
            </h1>
            <p className={`text-sm sm:text-lg font-medium ${slug === 'kg-balodyan' ? 'text-slate-700' : 'text-slate-350'}`}>
              Hindu Colony, Dadar (East), Mumbai
            </p>
            <div className="w-20 h-1.5 bg-[#D4AF37] rounded-full mt-2" />
            <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed font-medium ${slug === 'kg-balodyan' ? 'text-slate-800' : 'text-slate-300'}`}>
              {school.desc}
            </p>
          </div>
        </div>
      </section>

      {/* --- STATS OVERLAY BANNER --- */}
      <section className="relative z-20 -mt-8 max-w-4xl mx-auto px-4 w-full">
        <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center space-x-3 sm:border-r border-slate-100 pr-4">
            <Clock className={`w-5 h-5 ${theme.bulletColor} shrink-0`} />
            <div className="text-left">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Timings</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{school.timings}</span>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3 sm:border-r border-slate-100 pr-4">
            <Users className={`w-5 h-5 ${theme.bulletColor} shrink-0`} />
            <div className="text-left">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Annual Intake</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{school.intake}</span>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3">
            <GraduationCap className={`w-5 h-5 ${theme.bulletColor} shrink-0`} />
            <div className="text-left">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Grades</span>
              <span className="text-xs sm:text-sm font-bold text-slate-800">{school.grades}</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- VISION STATEMENT --- */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <span className={`text-xs font-bold uppercase tracking-widest bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full select-none shadow-2xs ${theme.primaryText}`}>
            Our Core Vision
          </span>
          <p className="text-sm sm:text-lg text-slate-700 italic font-semibold leading-relaxed">
            "{school.vision}"
          </p>
          <div className={`w-12 h-0.5 mx-auto rounded-full ${theme.accentBg}`} />
        </div>
      </section>

      {/* --- QUICK ACTION ADMISSIONS REDIRECT --- */}
      <section className="py-10 bg-slate-50 border-t border-b border-slate-200 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4 font-medium">
          <h3 className="text-lg font-serif font-extrabold text-slate-800">Interested in Admitting Your Child?</h3>
          <p className="text-slate-500 text-xs max-w-md mx-auto">
            Click the button below to view detailed schedules, eligibility criteria, and required checklists.
          </p>
          <a
            href={`/campus/dadar-east/schools/${slug}/admissions`}
            className={`inline-flex items-center justify-center px-6 py-2.5 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-smooth shadow-2xs group/btn cursor-pointer ${theme.accentBg} ${theme.accentHoverBg}`}
          >
            <span>Proceed to Admissions</span>
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform text-[#D4AF37]" />
          </a>
        </div>
      </section>
    </div>
  );
}



