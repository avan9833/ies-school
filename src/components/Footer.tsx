import React from 'react';
import { MapPin, Mail, Phone, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 text-xs border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider border-b border-[#b0261b] pb-2 inline-block">
              Contact Info
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#b0261b] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Indian Education Society<br />
                  Raja Shivaji Vidyasankul,<br />
                  Hindu Colony, Dadar (East),<br />
                  Mumbai - 400 014, Maharashtra, India.
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#b0261b] shrink-0" />
                <a href="mailto:admin@ies.edu" className="hover:text-white transition-smooth">
                  admin@ies.edu
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#b0261b] shrink-0" />
                <a href="tel:022-35159500" className="hover:text-white transition-smooth">
                  022 - 3515 9500
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider border-b border-[#b0261b] pb-2 inline-block">
              Quick Links
            </h3>
            <div className="flex flex-col space-y-3">
              {[
                { name: 'About', href: '/about' },
                { name: 'Campus', href: '/campus' },
                { name: 'Magazines', href: '/media/magazine' },
                { name: 'Photo Gallery', href: '/media/photo-gallery' },
                { name: 'Opportunities', href: '/careers/opportunities' },
                { name: 'Apply Online', href: '/careers/apply' },
                { name: 'Alumni', href: '/alumni' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center group text-slate-400 hover:text-white transition-smooth"
                >
                  <ChevronRight className="w-3.5 h-3.5 mr-1 text-[#b0261b] group-hover:translate-x-1 transition-transform animate-pulse" />
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Location Map */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider border-b border-[#b0261b] pb-2 inline-block">
              Location
            </h3>
            <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg bg-slate-900">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.955352003143!2d72.845844375026!3d19.021688982171728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cedc71aaaaa9%3A0xfa9454306b18a17c!2sIndian%20Education%20Society!5e0!3m2!1sen!2sin!4v1716205000849!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IES Map Location"
              />
            </div>
          </div>

        </div>

        <hr className="border-white/5" />

        {/* Copyright and Policy Bar */}
        <div className="space-y-4 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
            <div>
              &copy; {new Date().getFullYear()}{' '}
              <a href="#" className="text-white font-semibold hover:text-[#b0261b] transition-smooth">
                Indian Education Society
              </a>
              . All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              <a href="/#disclaimer" className="hover:text-white transition-smooth">Disclaimer</a>
              <span className="text-white/10">|</span>
              <a href="/#privacy" className="hover:text-white transition-smooth">Privacy Policy</a>
              <span className="text-white/10">|</span>
              <a href="/#terms" className="hover:text-white transition-smooth">Terms & Conditions</a>
              <span className="text-white/10">|</span>
              <a href="/#refund" className="hover:text-white transition-smooth">Refund & Cancellation Policy</a>
            </div>
          </div>
          <div className="text-[10px] text-slate-600 font-medium">
            Best viewed in resolution 1366 x 768 Pixels.
          </div>
        </div>
      </div>
    </footer>
  );
}
