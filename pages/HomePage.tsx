
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, ShieldCheck, Microscope, LayoutGrid } from 'lucide-react';
import { STATS, TESTIMONIALS, SERVICES } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-24 overflow-hidden bg-brand-navy">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30 grayscale" 
            alt="NYC Skyline" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-5 py-2 rounded-full text-[11px] font-bold mb-10 border border-white/20 uppercase tracking-widest">
              <LayoutGrid size={14} className="text-brand-blue" />
              <span>NYC'S Leading Compliance Partner Since 2011</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-[92px] font-extrabold text-white mb-8 leading-[0.9] tracking-tighter">
              Navigate NYC <br/>
              Compliance <span className="text-brand-blue">With Confidence</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl font-light">
              We help building owners and property managers master New York's complex regulatory landscape—from energy laws to environmental safety.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-16">
              <Link 
                to="/contact" 
                className="bg-brand-blue text-white px-10 py-5 rounded-xl font-bold text-xl hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/40 text-center"
              >
                Schedule Free Consultation
              </Link>
              <Link 
                to="/services/ll97" 
                className="bg-white/5 backdrop-blur-md text-white border-2 border-white/30 px-10 py-5 rounded-xl font-bold text-xl hover:bg-white/10 transition-all text-center"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* High-Impact Stats Bar */}
      <section className="bg-[#001a35] py-14">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-4 items-center">
            {STATS.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <p className="text-5xl md:text-6xl font-black text-white mb-3 group-hover:text-brand-blue transition-colors duration-300 tracking-tighter">
                  {stat.value}
                </p>
                <p className="text-[11px] font-bold text-brand-blue uppercase tracking-[0.25em] opacity-80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-28 bg-neutral-50">
        <div className="container mx-auto px-6">
          <div className="text-left max-w-2xl mb-20">
            <h2 className="text-brand-navy text-5xl md:text-6xl font-extrabold mb-8 tracking-tight leading-none">Full-Portfolio Compliance.</h2>
            <p className="text-neutral-500 text-2xl font-light">Comprehensive solutions for NYC's most established building portfolios.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Energy Compliance', icon: Zap, laws: ['ll97', 'll87', 'll84', 'll88', 'll33'], color: 'blue' },
              { title: 'Environmental', icon: Microscope, laws: ['lead', 'mold'], color: 'green' },
              { title: 'Safety & Maintenance', icon: ShieldCheck, laws: ['ll152', 'll126'], color: 'orange' }
            ].map((cat, i) => (
              <div key={i} className="group p-12 bg-white rounded-[3rem] border border-neutral-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-10 bg-brand-navy text-white group-hover:bg-brand-blue transition-colors shadow-xl">
                  <cat.icon size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-8 text-brand-navy tracking-tight">{cat.title}</h3>
                <ul className="space-y-5 mb-12 flex-grow">
                  {cat.laws.map((lawId) => {
                    const service = SERVICES.find(s => s.id === lawId);
                    return (
                      <li key={lawId} className="flex items-center gap-4 text-neutral-600 text-lg">
                        <CheckCircle size={22} className="text-brand-blue shrink-0" />
                        <Link to={`/services/${lawId}`} className="font-medium hover:text-brand-blue transition-colors">
                          {service?.title || lawId.toUpperCase()}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-3 font-bold text-brand-blue group-hover:gap-5 transition-all text-sm uppercase tracking-[0.2em]">
                  Get Managed <ArrowRight size={22} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ReHub Portal Section - MATCHING SCREENSHOT */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-[#001c3d] rounded-[3.5rem] p-12 lg:p-24 text-white relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] -mr-24 -mt-24"></div>
            <div className="lg:w-1/2 relative z-10">
              <p className="text-brand-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-8">Software Ecosystem</p>
              <h2 className="text-5xl md:text-6xl font-extrabold mb-10 leading-[1.1] tracking-tight">
                The ReHub <br/>
                Portal <br/>
                Experience.
              </h2>
              <p className="text-xl text-gray-400 mb-12 font-light leading-relaxed max-w-lg">
                Our proprietary SaaS dashboard gives property managers real-time visibility into their entire portfolio's compliance status, audit trail, and upcoming deadlines.
              </p>
              <a 
                href="https://re-hub-portal-landing-final.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-4 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(59,130,246,0.5)]"
              >
                Enter ReHub Portal <ArrowRight size={24} />
              </a>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-4 shadow-2xl overflow-hidden">
                {/* Replaced with a verified high-quality dashboard Unsplash ID */}
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=1400" 
                  className="rounded-[2rem] w-full h-auto" 
                  alt="ReHub Analytics Dashboard" 
                />
              </div>
              {/* Decorative shadow element beneath the image */}
              <div className="absolute -bottom-10 left-10 right-10 h-20 bg-brand-blue/20 blur-[60px] -z-10 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-neutral-50/50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-navy tracking-tight mb-20">What Owners Are Saying.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-14 rounded-[3rem] border border-neutral-100 flex flex-col text-left shadow-sm hover:shadow-xl transition-all">
                <p className="text-2xl text-brand-navy font-medium italic mb-12 flex-grow leading-relaxed">"{t.quote}"</p>
                <div className="pt-10 border-t border-neutral-100">
                  <p className="font-bold text-brand-navy text-xl">{t.author}</p>
                  <p className="text-sm text-neutral-500 font-bold uppercase tracking-[0.15em] mt-2">{t.title}, {t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 bg-brand-navy text-white text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-10 tracking-tight">Protect Your Portfolio.</h2>
          <p className="text-2xl text-gray-400 mb-14 max-w-3xl mx-auto font-light leading-relaxed">
            Join hundreds of NYC property managers who trust Redocs to handle the "dirty work" of compliance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-brand-blue text-white px-14 py-6 rounded-2xl font-bold text-2xl hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/40">
              Schedule Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
