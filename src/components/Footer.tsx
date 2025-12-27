import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Grid, ArrowRight, Sparkles } from 'lucide-react';
import { SocialHubModal } from './SocialHubModal';

interface FooterProps {
  onViewChange?: (view: string) => void;
}

export function Footer({ onViewChange }: FooterProps) {
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);

  return (
    <footer className="bg-void text-white relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-cinema via-void to-black" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tv-green/30 to-transparent" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-tv-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="space-y-6">
            <div className="mb-6">
              <img
                src={`${import.meta.env.BASE_URL}sungat-logo.png`}
                alt="SUNGAT"
                className="h-14 w-auto object-contain hover:opacity-80 transition-opacity"
              />
            </div>
            <p className="text-gray-400 leading-relaxed text-sm italic font-light border-l-2 border-tv-green/30 pl-4 py-1">
              "The stories we tell define us.<br />
              The lessons we learn inspire us.<br />
              The ideas that we share ignite us.<br /><br />
              <span className="text-tv-green not-italic font-medium">For us helping you achieve your goal is our goal."</span>
            </p>

            {/* Social Links */}
            <div className="space-y-4">
              <div className="flex space-x-3">
                <a
                  href="https://www.instagram.com/sungat.art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-tv-green/50 transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/sungat.art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-tv-green/50 transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/sungat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-tv-green/50 transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>

              <button
                onClick={() => setIsSocialModalOpen(true)}
                className="group flex items-center space-x-2 text-xs font-bold tracking-widest uppercase text-gray-500 hover:text-tv-green transition-colors"
              >
                <Grid className="w-4 h-4" />
                <span>View Social Hub</span>
                <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-base font-black mb-6 tracking-widest uppercase text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-tv-green" />
              Platform
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Browse Talent', view: 'talent' },
                { label: 'Scout Locations', view: 'locations' },
                { label: 'Production Houses', view: 'productions' },
                { label: 'Casting Calls', view: 'opportunities' }
              ].map((link) => (
                <li key={link.view}>
                  <button
                    onClick={() => onViewChange?.(link.view)}
                    className="group flex items-center text-gray-400 hover:text-white transition-all duration-300 text-sm"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-base font-black mb-6 tracking-widest uppercase text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-white" />
              Company
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', view: 'about' },
                { label: 'Careers', view: 'careers' },
                { label: 'Privacy Policy', view: 'privacy' },
                { label: 'Terms of Service', view: 'terms' }
              ].map((link) => (
                <li key={link.view}>
                  <button
                    onClick={() => onViewChange?.(link.view)}
                    className="group flex items-center text-gray-400 hover:text-white transition-all duration-300 text-sm"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-black mb-6 tracking-widest uppercase text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-white" />
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-electric-blue/10 group-hover:border-electric-blue/30 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="pt-1">+92 (21) 3555-0123</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-electric-blue/10 group-hover:border-electric-blue/30 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="pt-1">info@sungat.art</span>
              </li>
              <li className="flex items-start space-x-3 text-gray-400 hover:text-white transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-electric-blue/10 group-hover:border-electric-blue/30 transition-all">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="pt-1 leading-relaxed">
                  G8 Ground Floor, Al Mariam Arcade<br />
                  Karachi, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-gray-500">
              © 2025 <span className="text-white font-black uppercase tracking-widest">SUNGAT</span>. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <button
                onClick={() => onViewChange?.('privacy')}
                className="text-gray-500 hover:text-white transition-colors"
              >
                Privacy
              </button>
              <button
                onClick={() => onViewChange?.('terms')}
                className="text-gray-500 hover:text-white transition-colors"
              >
                Terms
              </button>
              <button
                onClick={() => onViewChange?.('privacy')}
                className="text-gray-500 hover:text-white transition-colors"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>

      <SocialHubModal isOpen={isSocialModalOpen} onClose={() => setIsSocialModalOpen(false)} />
    </footer>
  );
}
