import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Grid, Sparkles } from 'lucide-react';
import { SocialHubModal } from './SocialHubModal';

interface FooterProps {
  onViewChange?: (view: string) => void;
}

export function Footer({ onViewChange }: FooterProps) {
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);

  return (
    <footer className="bg-black text-white relative overflow-hidden font-body">
      {/* Subtle Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-black z-0" />

      {/* Soft Glow */}
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12 mb-12 sm:mb-16">

          {/* Brand Column */}
          <div className="space-y-6">
            <div className="mb-6">
              <img
                src={`${import.meta.env.BASE_URL}sungat-logo.png`}
                alt="SUNGAT"
                className="h-10 sm:h-12 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="space-y-4">
              <p className="text-gray-500 leading-relaxed text-[13px] font-medium max-w-sm">
                Pakistan's premium hub for verified cinematic talent, high-end production facilities, and heritage locations.
              </p>
              <div className="flex items-center gap-2 text-brand-gold text-[10px] font-black uppercase tracking-[0.2em] italic">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cinematic Excellence</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              {[
                { icon: Instagram, href: "https://www.instagram.com/sungat.art", label: "Instagram" },
                { icon: Facebook, href: "https://www.facebook.com/sungat.art", label: "Facebook" },
                { icon: Linkedin, href: "https://www.linkedin.com/company/sungat/", label: "LinkedIn" }
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${social.label} page`}
                    className="w-11 h-11 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 hover:bg-brand-gold hover:text-black hover:border-brand-gold hover:-translate-y-1 transition-all duration-500 shadow-2xl"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
              <button
                onClick={() => setIsSocialModalOpen(true)}
                className="w-11 h-11 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 hover:bg-white hover:text-black hover:scale-105 transition-all duration-500 shadow-2xl"
                title="View Social Hub"
              >
                <Grid className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Platform Links */}
          <div className="sm:pl-4">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Platform</h3>
            <ul className="space-y-4">
              {[
                { label: 'Browse Talent', view: 'talent' },
                { label: 'Scout Locations', view: 'locations' },
                { label: 'Production Houses', view: 'productions' },
                { label: 'Casting Calls', view: 'opportunities' }
              ].map((link) => (
                <li key={link.view}>
                  <button
                    onClick={() => onViewChange?.(link.view)}
                    className="text-gray-400 hover:text-brand-gold hover:translate-x-1 transition-all duration-300 text-sm flex items-center gap-2 py-1"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">Company</h3>
            <ul className="space-y-4">
              {[
                { label: 'About Us', view: 'about' },
                { label: 'Careers', view: 'careers' },
                { label: 'Privacy Policy', view: 'privacy' },
                { label: 'Terms of Service', view: 'terms' }
              ].map((link) => (
                <li key={link.view}>
                  <button
                    onClick={() => onViewChange?.(link.view)}
                    className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm py-1"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-8">Contact Us</h3>
            <ul className="space-y-8">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 shrink-0 group-hover:bg-brand-gold group-hover:text-black transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mb-1 italic">Phone</p>
                  <a href="tel:+922135550123" className="text-sm font-bold text-gray-300 hover:text-brand-gold transition-colors block">
                    +92 (21) 3555-0123
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 shrink-0 group-hover:bg-brand-gold group-hover:text-black transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mb-1 italic">Email</p>
                  <a href="mailto:info@sungat.art" className="text-sm font-bold text-gray-300 hover:text-brand-gold transition-colors block">
                    info@sungat.art
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-500 shrink-0 group-hover:bg-brand-gold group-hover:text-black transition-all">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mb-1 italic">Address</p>
                  <p className="text-sm font-bold text-gray-300 leading-relaxed group-hover:text-white transition-colors">
                    G8 Al Mariam Arcade<br />Karachi, Pakistan
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-900 pt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6 md:gap-4">
          <p className="text-gray-600 text-xs text-center md:text-left">
            © 2025 <span className="text-gray-400 font-bold">SUNGAT</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-600">
            <button onClick={() => onViewChange?.('privacy')} className="hover:text-white transition-colors">Privacy</button>
            <button onClick={() => onViewChange?.('terms')} className="hover:text-white transition-colors">Terms</button>
            <button onClick={() => onViewChange?.('cookies')} className="hover:text-white transition-colors">Cookies</button>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>

      <SocialHubModal isOpen={isSocialModalOpen} onClose={() => setIsSocialModalOpen(false)} />
    </footer >
  );
}
