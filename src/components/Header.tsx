import { Menu, X, Globe } from 'lucide-react';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const navbarTextRefs = useRef([]);

  const navItems = [
    { id: '', label: 'Home' },
    { id: 'who-we-are', label: 'Who We Are' },
    { id: 'projects', label: 'Projects' },
    { id: 'youth-hub', label: 'Youth Hub' },
    { id: 'contact-us', label: 'Contact' },
  ];
  
  const handleNavClick = (id) => {
    navigate(`/${id}`);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[10vh] lg:h-20">
          {/* Logo + Brand */}
          <div
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick('')}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F2027] to-[#203A43] rounded-full blur-sm opacity-40 group-hover:opacity-60 transition-opacity"></div>
              <Globe className="size-5 lg:size-9 text-[#00B4AA] relative" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-sm lg:text-xl font-bold bg-gradient-to-r from-[#0F2027] to-[#2C5364] bg-clip-text text-transparent">
                Worldzenithlife
              </h1>
              <p className="text-[10px] lg:text-xs text-gray-500 font-medium tracking-wide">
                Global Vision | Sustainable Future
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, idx) => (
              <button
                ref={(el) => (navbarTextRefs.current[idx] = el)}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-sm text-gray-700 font-medium transition-all duration-300 hover:text-[#00B4AA] hover:scale-105"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact-us')}
              className="bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-8 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-[#00B4AA]/30 transition-all duration-300 hover:scale-105"
            >
              Join the Movement
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 bg-white rounded-b-2xl shadow-lg animate-in slide-in-from-top">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#00B4AA] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact-us')}
              className="w-full mt-4 bg-gradient-to-r from-[#00B4AA] to-[#008C86] text-white px-6 py-3 rounded-full text-sm font-medium shadow-md"
            >
              Join the Movement
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}