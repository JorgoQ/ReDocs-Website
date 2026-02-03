
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, ExternalLink } from 'lucide-react';
import { SERVICES } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState('Energy');
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const REHUB_PORTAL_URL = "https://re-hub-portal-landing-final.vercel.app/";

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const categorizedServices = {
    Energy: SERVICES.filter(s => s.category === 'Energy'),
    Environmental: SERVICES.filter(s => s.category === 'Environmental'),
    Safety: SERVICES.filter(s => s.category === 'Safety'),
  };

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'Energy': return 'NYC Energy Compliance';
      case 'Environmental': return 'NYC Environmental Compliance';
      case 'Safety': return 'NYC Maintenance & Safety Compliance';
      default: return cat;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-white border-b border-neutral-100 py-3">
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Stylized Text Logo */}
        <Link to="/" className="flex items-center gap-1 group">
          <span className="text-2xl md:text-3xl font-black tracking-tighter text-brand-navy">
            RE<span className="text-brand-blue">DOCS</span>
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2 group-hover:scale-150 transition-transform"></div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          <Link 
            to="/" 
            className={`text-[15px] font-semibold transition-colors hover:text-brand-blue ${location.pathname === '/' ? 'text-brand-blue' : 'text-brand-navy'}`}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`text-[15px] font-semibold transition-colors hover:text-brand-blue ${location.pathname === '/about' ? 'text-brand-blue' : 'text-brand-navy'}`}
          >
            About
          </Link>
          
          <div className="relative" ref={dropdownRef}>
            <button 
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              className={`flex items-center gap-1 text-[15px] font-semibold transition-colors hover:text-brand-blue outline-none ${location.pathname.startsWith('/services') ? 'text-brand-blue' : 'text-brand-navy'}`}
            >
              Services <ChevronDown size={14} className={`transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {servicesDropdownOpen && (
              <div 
                onMouseLeave={() => setServicesDropdownOpen(false)}
                className="absolute top-full right-[-100px] mt-4 w-[600px] bg-white shadow-2xl rounded-2xl border border-neutral-100 overflow-hidden flex animate-fade-in-down"
              >
                <div className="w-[260px] bg-neutral-50 border-r border-neutral-100 p-4 space-y-1">
                  {Object.entries(categorizedServices).map(([cat]) => (
                    <button
                      key={cat}
                      onMouseEnter={() => setActiveServiceTab(cat)}
                      className={`w-full text-left px-5 py-4 rounded-xl flex items-center justify-between transition-all font-bold text-[13px] leading-tight ${
                        activeServiceTab === cat ? 'bg-white text-brand-blue shadow-md' : 'text-brand-navy hover:bg-white/50'
                      }`}
                    >
                      <span className="max-w-[180px]">{getCategoryLabel(cat)}</span>
                      <ChevronRight size={14} className={activeServiceTab === cat ? 'opacity-100' : 'opacity-30'} />
                    </button>
                  ))}
                </div>
                
                <div className="flex-1 p-8 bg-white min-h-[320px]">
                  <div className="space-y-1">
                    {categorizedServices[activeServiceTab as keyof typeof categorizedServices].map(service => (
                      <Link
                        key={service.id}
                        to={`/services/${service.id}`}
                        onClick={() => setServicesDropdownOpen(false)}
                        className="block px-4 py-3 rounded-xl hover:bg-neutral-50 group transition-all"
                      >
                        <p className="font-semibold text-brand-navy group-hover:text-brand-blue transition-colors text-[15px]">
                          {service.title} {service.lawReference && <span className="text-neutral-400 font-normal ml-1">({service.lawReference})</span>}
                        </p>
                      </Link>
                    ))}
                    <Link
                      to="/contact"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="block px-4 py-3 mt-4 text-brand-blue font-bold text-[13px] uppercase tracking-wider hover:translate-x-1 transition-transform"
                    >
                      Get Managed →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link 
            to="/blog" 
            className={`text-[15px] font-semibold transition-colors hover:text-brand-blue ${location.pathname === '/blog' ? 'text-brand-blue' : 'text-brand-navy'}`}
          >
            Blog
          </Link>
          <Link 
            to="/contact" 
            className={`text-[15px] font-semibold transition-colors hover:text-brand-blue ${location.pathname === '/contact' ? 'text-brand-blue' : 'text-brand-navy'}`}
          >
            Contact
          </Link>
          
          <a
            href={REHUB_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-brand-blue text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 ml-2"
          >
            <ExternalLink size={16} />
            <span className="text-[15px]">ReHub Portal</span>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden p-2 rounded-lg text-brand-navy hover:bg-neutral-50 transition-colors"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-neutral-100 lg:hidden p-6 animate-fade-in-down h-screen overflow-y-auto pb-32">
          <div className="flex flex-col gap-6">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-bold text-brand-navy border-b border-neutral-50 pb-2">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="text-xl font-bold text-brand-navy border-b border-neutral-50 pb-2">About</Link>
            
            <div className="space-y-4">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Compliance Services</p>
              {Object.entries(categorizedServices).map(([cat, laws]) => (
                <div key={cat} className="space-y-2">
                  <p className="text-sm font-bold text-brand-blue">{getCategoryLabel(cat)}</p>
                  <div className="grid grid-cols-1 gap-2 pl-4">
                    {laws.map(law => (
                      <Link key={law.id} to={`/services/${law.id}`} onClick={() => setIsOpen(false)} className="text-neutral-600 font-medium py-1">
                        {law.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Link to="/blog" onClick={() => setIsOpen(false)} className="text-xl font-bold text-brand-navy border-b border-neutral-50 pb-2">Blog</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="text-xl font-bold text-brand-navy border-b border-neutral-50 pb-2">Contact</Link>
            
            <a
              href={REHUB_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-brand-blue text-white py-4 rounded-xl font-bold mt-4"
            >
              <ExternalLink size={20} />
              <span>ReHub Portal</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
