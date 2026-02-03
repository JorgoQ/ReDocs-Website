
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Youtube, Mail, Linkedin, Phone, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white overflow-hidden border-t border-white/5">
      {/* Building Strip Overlay - High Quality Skyscraper Photos */}
      <div className="flex h-40 opacity-10 grayscale hover:grayscale-0 transition-all duration-1000">
        {[
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
          "https://images.unsplash.com/photo-1555126639-55615d867c2a",
          "https://images.unsplash.com/photo-1522071823931-0d9273219a60",
          "https://images.unsplash.com/photo-1542361345-89e58247f2d5",
          "https://images.unsplash.com/photo-1449156003053-c3d327855074",
          "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df"
        ].map((url, i) => (
          <img
            key={i}
            src={`${url}?auto=format&fit=crop&q=80&w=600`}
            alt="NYC Real Estate"
            className="flex-1 object-cover"
          />
        ))}
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand & Mission */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-1">
              <span className="text-2xl md:text-3xl font-black tracking-tighter text-white">
                RE<span className="text-brand-blue">DOCS</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed text-lg font-light">
              NYC's trusted advisor to buildings. Providing white-glove compliance services for energy, environment, and safety since 2011.
            </p>
            <div className="flex gap-5">
              {[Facebook, Youtube, Mail, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:scale-110 transition-all border border-white/10">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          {/* Compliance Laws */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-white tracking-tight uppercase text-xs tracking-[0.2em]">Mandates</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services/ll97" className="hover:text-brand-blue transition-colors">Local Law 97 (Carbon)</Link></li>
              <li><Link to="/services/ll87" className="hover:text-brand-blue transition-colors">Local Law 87 (Audits)</Link></li>
              <li><Link to="/services/ll84" className="hover:text-brand-blue transition-colors">Local Law 84/133 (Benchmarking)</Link></li>
              <li><Link to="/services/ll33" className="hover:text-brand-blue transition-colors">Local Law 33 (Letter Grades)</Link></li>
              <li><Link to="/services/ll152" className="hover:text-brand-blue transition-colors">Gas Pipe Safety</Link></li>
            </ul>
          </div>

          {/* Corporate */}
          <div>
            <h4 className="text-xl font-bold mb-8 text-white tracking-tight uppercase text-xs tracking-[0.2em]">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/about" className="hover:text-brand-blue transition-colors">Our History</Link></li>
              <li><Link to="/blog" className="hover:text-brand-blue transition-colors">Redocs Roundtable</Link></li>
              <li><Link to="/contact" className="hover:text-brand-blue transition-colors">Partner With Us</Link></li>
              <li><a href="https://re-hub-portal-landing-final.vercel.app/" className="hover:text-brand-blue transition-colors" target="_blank" rel="noopener noreferrer">ReHub Portal Login</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-8">
            <h4 className="text-xl font-bold mb-2 text-white tracking-tight uppercase text-xs tracking-[0.2em]">Contact</h4>
            <div className="space-y-5 text-gray-400">
              <a href="tel:2126501591" className="flex items-center gap-4 hover:text-brand-blue transition-colors group">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <span className="font-bold text-lg text-white">(212) 650-1591</span>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-blue mt-1">
                  <MapPin size={18} />
                </div>
                <span className="leading-tight">500 Mamaroneck Ave, Ste 320<br />Harrison, NY 10528</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-brand-blue">
                  <Clock size={18} />
                </div>
                <span>Mon - Fri, 9a - 5p</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Redocs, Inc. All Rights Reserved. | Designed for NYC Real Estate Professionals.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
