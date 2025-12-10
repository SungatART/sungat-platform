import { useState } from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Grid } from 'lucide-react';
import { SocialHubModal } from './SocialHubModal';

export function Footer() {
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);

  return (
    <footer className="bg-black text-white border-t border-white/10 pt-16 pb-8 font-montserrat">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-center">
          {/* Brand Column */}
          <div className="space-y-6 flex flex-col items-center">
            <div className="flex flex-col items-end leading-none">
              <span className="text-3xl font-montserrat font-black tracking-tighter text-white">SUNGAT</span>
              <span className="text-[10px] font-light tracking-[0.6em] text-gray-500 mr-0.5">ART</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Discover and connect with Pakistan's finest talent, locations, and production houses. Your vision, produced.
            </p>
            <div className="flex flex-col items-center space-y-4">
              <div className="flex space-x-4 justify-center">
                <a href="https://www.instagram.com/sungat.art" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-110 transform">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/sungat.art" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-110 transform">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/company/sungat/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 hover:scale-110 transform">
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
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Browse Talent</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Scout Locations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Production Houses</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Casting Calls</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-6 tracking-wide">COMPANY</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white hover:scale-105 transition-all duration-300 inline-block">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-bold mb-6 tracking-wide">CONTACT</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex flex-col items-center space-y-2">
                <Phone className="w-5 h-5 text-white" />
                <span>+92 300 1234567</span>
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
          <p>&copy; 2024 Sungat Platform. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>

      <SocialHubModal isOpen={isSocialModalOpen} onClose={() => setIsSocialModalOpen(false)} />
    </footer>
  );
}
