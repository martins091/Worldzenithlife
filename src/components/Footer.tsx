import { Globe, Instagram, Facebook, Linkedin, LucideTwitter, Mail, Heart, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  
  const handleNavClick = (section) => {
    navigate(`/${section}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#0A0F1A] via-[#0F2027] to-[#1A2A35] text-white pt-16 pb-8 relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#00B4AA] rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#2C5364] rounded-full blur-3xl animate-pulse delay-300"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-[#00B4AA] rounded-full blur-sm opacity-30"></div>
                <Globe className="w-8 h-8 text-[#00B4AA] relative" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Worldzenithlife
                </h3>
                <p className="text-xs text-[#00B4AA]">Global Vision · Local Impact</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Driving sustainable development, empowering communities, and creating innovative 
              solutions for a better tomorrow — from local roots to global reach.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <Heart className="w-4 h-4 text-[#00B4AA]" />
              <span className="text-gray-500 text-xs">25,000+ Changemakers</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-bold text-lg mb-4 bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavClick('')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('who-we-are')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Who We Are
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('projects')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Our Impact
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('youth-hub')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Youth Hub
                </button>
              </li>
            </ul>
          </div>

          {/* Get Involved Column */}
          <div>
            <h4 className="font-bold text-lg mb-4 bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Get Involved
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavClick('contact-us')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Join the Movement
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact-us')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Partner With Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact-us')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Support Our Mission
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact-us')}
                  className="text-gray-400 hover:text-[#00B4AA] transition-colors text-sm"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-bold text-lg mb-4 bg-gradient-to-r from-[#00B4AA] to-[#4FD1C5] bg-clip-text text-transparent">
              Connect With Us
            </h4>
            <div className="flex space-x-3 mb-6">
              <a
                href="#"
                className="bg-white/5 p-2.5 rounded-full hover:bg-gradient-to-r hover:from-[#00B4AA] hover:to-[#008C86] transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="bg-white/5 p-2.5 rounded-full hover:bg-gradient-to-r hover:from-[#00B4AA] hover:to-[#008C86] transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="bg-white/5 p-2.5 rounded-full hover:bg-gradient-to-r hover:from-[#00B4AA] hover:to-[#008C86] transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <LucideTwitter className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="bg-white/5 p-2.5 rounded-full hover:bg-gradient-to-r hover:from-[#00B4AA] hover:to-[#008C86] transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
              </a>
            </div>
            <div className="space-y-2">
              <p className="text-gray-400 text-sm flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00B4AA]" />
                <a href="mailto:info@worldzenithlife.com" className="hover:text-[#00B4AA] transition-colors">
                  info@worldzenithlife.com
                </a>
              </p>
              <p className="text-gray-500 text-xs flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[#00B4AA]" />
                <span>Global Headquarters</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Worldzenithlife. All rights reserved. 
            Developed by <a href="https://www.tinzwave.com" className="text-[#00B4AA] hover:text-[#4FD1C5] transition-colors hover:underline">Tinzwave Technologies</a>.
          </p>
          <div className="flex justify-center gap-6 mt-3">
            <a href="#" className="text-gray-500 text-xs hover:text-[#00B4AA] transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 text-xs hover:text-[#00B4AA] transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 text-xs hover:text-[#00B4AA] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}