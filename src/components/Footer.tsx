import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Grid } from 'lucide-react';
import { SocialHubModal } from './SocialHubModal';

interface FooterProps {
  onViewChange?: (view: string) => void;
}

export function Footer({ onViewChange }: FooterProps) {
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);

  return (
    <footer className="bg-black text-white border-t border-white/10 pt-16 pb-8 font-montserrat">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-center">
          {/* Brand Column */}
          <div className="space-y-6 flex flex-col items-center">
            <div className="flex justify-center mb-4">
              <img
                src="/sungat-platform/sungat-logo.png"
                alt="SUNGAT"
                className="h-16 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Discover and connect with Pakistan's finest talent, locations, and production houses. Your vision, produced.
            </p>
            <div className="flex flex-col items-center space-y-4">
              <div className="flex space-x-4 justify-center">
                <a href="https://www.instagram.com/sungat.art" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-110 transform" aria-label="Follow us on Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/sungat.art" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-110 transform" aria-label="Follow us on Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/sungat/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-110 transform" aria-label="Follow us on LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <button
                onClick={() => setIsSocialModalOpen(true)}
                className="flex items-center space-x-2 text-xs font-semibold tracking-widest uppercase text-gray-500 hover:text-white transition-colors border-b border-transparent hover:border-white pb-0.5"
              >
                <Grid className="w-3 h-3" />
                <span>View Social Hub</span>
              </button>
            </div>
          </div>

          {/* ... Quick Links ... */}
          {/* ... Company ... */}
          {/* ... Contact ... */}

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-6 tracking-wide">PLATFORM</h3>
            <ul className="space-y-4 p-0 list-none text-center">
              <li><button onClick={() => onViewChange?.('talent')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Browse Talent</button></li>
              <li><button onClick={() => onViewChange?.('locations')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Scout Locations</button></li>
              <li><button onClick={() => onViewChange?.('productions')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Production Houses</button></li>
              <li><button onClick={() => onViewChange?.('opportunities')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Casting Calls</button></li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-6 tracking-wide">COMPANY</h3>
            <ul className="space-y-4 p-0 list-none text-center">
              <li><button onClick={() => onViewChange?.('about')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">About Us</button></li>
              <li><button onClick={() => onViewChange?.('careers')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Careers</button></li>
              <li><button onClick={() => onViewChange?.('privacy')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Privacy Policy</button></li>
              <li><button onClick={() => onViewChange?.('terms')} className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Terms of Service</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-6 tracking-wide">CONTACT</h3>
            <ul className="space-y-4 text-sm text-gray-400 p-0 list-none">
              <li className="flex flex-col items-center space-y-2">
                <Phone className="w-5 h-5 text-white" />
                <span>+92 (21) 3555-0123</span>
              </li>
              <li className="flex flex-col items-center space-y-2">
                <Mail className="w-5 h-5 text-white" />
                <span>info@sungat.art</span>
              </li>
              <li className="flex flex-col items-center space-y-2 text-center">
                <MapPin className="w-5 h-5 text-white" />
                <span>G8 Ground Floor, Al Mariam Arcade Mariam St, Britto Rd, Soldier Bazaar Parsi Colony Saddar, Karachi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col items-center text-sm text-gray-500 gap-4">
          <p>&copy; 2025 Sungat Platform. All rights reserved.</p>
          <div className="flex space-x-6">
            <button onClick={() => onViewChange?.('privacy')} className="hover:text-white transition-colors">Privacy</button>
            <button onClick={() => onViewChange?.('terms')} className="hover:text-white transition-colors">Terms</button>
            <button onClick={() => onViewChange?.('privacy')} className="hover:text-white transition-colors">Cookies</button>
          </div>
        </div>
      </div>

      <SocialHubModal isOpen={isSocialModalOpen} onClose={() => setIsSocialModalOpen(false)} />
    </footer>
  );
}
