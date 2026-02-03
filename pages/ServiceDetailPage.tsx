
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { SERVICES } from '../constants';
import { CheckCircle, Clock, FileText, ArrowRight, Phone, ShieldCheck, Mail, AlertTriangle } from 'lucide-react';

const ServiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <Navigate to="/" replace />;

  return (
    <div className="bg-white">
      {/* Dynamic Service Hero - Dark Aesthetic */}
      <section className="relative min-h-[50vh] flex items-center pt-32 pb-20 overflow-hidden bg-brand-navy">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="NYC Background" 
          />
          <div className="absolute inset-0 bg-brand-navy/60"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <span className="bg-brand-blue text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em] mb-8 inline-block shadow-lg shadow-blue-500/20">
              {service.category} Compliance
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter leading-none">
              {service.title}
            </h1>
            <p className="text-2xl md:text-3xl text-brand-blue font-bold tracking-tight mb-8">
              {service.lawReference}
            </p>
            <div className="flex flex-wrap gap-4">
               <div className="flex items-center gap-2 text-white/70 text-sm font-medium border border-white/10 px-4 py-2 rounded-xl bg-white/5">
                 <ShieldCheck size={18} className="text-brand-blue" />
                 DOB Authorized
               </div>
               <div className="flex items-center gap-2 text-white/70 text-sm font-medium border border-white/10 px-4 py-2 rounded-xl bg-white/5">
                 <FileText size={18} className="text-brand-blue" />
                 Certified Reporting
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
            
            {/* Left Content: Detailed Information */}
            <div className="lg:col-span-2 space-y-20">
              {/* Introduction */}
              <div className="space-y-8">
                <h2 className="text-4xl font-extrabold text-brand-navy tracking-tight">Understanding {service.title}</h2>
                <p className="text-xl text-neutral-600 leading-relaxed font-light">
                  {service.fullDescription}
                </p>
                <div className="p-8 bg-neutral-50 rounded-[2.5rem] border border-neutral-100 flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-blue shadow-sm shrink-0 mt-1">
                    <ShieldCheck size={24} />
                  </div>
                  <p className="text-neutral-500 leading-relaxed italic">
                    "Our goal is not just to file a report, but to ensure your property asset is protected from the long-term liabilities associated with NYC's evolving mandates."
                  </p>
                </div>
              </div>

              {/* Requirements Grid */}
              <div className="bg-brand-navy text-white p-10 md:p-16 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-[80px] -mr-20 -mt-20"></div>
                <h3 className="text-3xl font-extrabold mb-12 flex items-center gap-4 relative z-10">
                  <FileText className="text-brand-blue" size={32} />
                  Mandatory Requirements
                </h3>
                <ul className="grid grid-cols-1 gap-8 relative z-10">
                  {service.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-5 group">
                      <div className="mt-1.5 shrink-0">
                        <CheckCircle className="text-brand-blue group-hover:scale-110 transition-transform" size={24} />
                      </div>
                      <span className="text-xl text-gray-300 leading-tight font-light">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deadline Alert if available */}
              {service.deadlines && (
                <div className="bg-brand-warning/10 p-10 rounded-[2.5rem] border border-brand-warning/20 flex flex-col md:flex-row items-center md:items-start gap-8">
                  <div className="w-16 h-16 bg-brand-warning rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xl shadow-brand-warning/30 animate-pulse">
                    <AlertTriangle size={32} />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-brand-navy text-2xl mb-3 tracking-tight">Critical Compliance Deadlines</h4>
                    <p className="text-lg text-neutral-700 leading-relaxed font-medium">{service.deadlines}</p>
                    <p className="text-sm text-neutral-500 mt-4">Late filings may result in significant daily fines from the NYC Department of Buildings.</p>
                  </div>
                </div>
              )}

              {/* Redocs Approach */}
              <div className="space-y-10">
                <h2 className="text-4xl font-extrabold text-brand-navy tracking-tight">The Redocs Advantage</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-10 bg-neutral-50 rounded-3xl border border-neutral-100 hover:shadow-xl transition-all">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-blue mb-6 shadow-sm">
                      <Clock size={24} />
                    </div>
                    <h5 className="font-extrabold text-brand-navy text-2xl mb-4 tracking-tight">Rapid Assessment</h5>
                    <p className="text-neutral-500 leading-relaxed font-light">We deploy experienced field engineers immediately to identify issues before they become violations.</p>
                  </div>
                  <div className="p-10 bg-neutral-50 rounded-3xl border border-neutral-100 hover:shadow-xl transition-all">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-blue mb-6 shadow-sm">
                      <Mail size={24} />
                    </div>
                    <h5 className="font-extrabold text-brand-navy text-2xl mb-4 tracking-tight">DOB Liaison</h5>
                    <p className="text-neutral-500 leading-relaxed font-light">We handle all technical communications with the DOB and city agencies, managing your audit trail end-to-end.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Conversions */}
            <div className="lg:col-span-1 space-y-8 sticky top-32">
              <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-neutral-100">
                <h4 className="text-3xl font-extrabold text-brand-navy mb-4 text-center tracking-tight leading-tight">Secure Your Quote</h4>
                <p className="text-neutral-500 text-center mb-10 leading-relaxed font-light">
                  Avoid costly penalties. Get a fixed-fee proposal for your building portfolio within 24 hours.
                </p>
                <div className="space-y-4">
                  <Link 
                    to="/contact" 
                    className="flex items-center justify-center gap-3 w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-xl text-center shadow-2xl shadow-blue-500/20 hover:bg-blue-600 transition-all transform hover:-translate-y-1"
                  >
                    Get Started <ArrowRight size={22} />
                  </Link>
                  <a 
                    href="tel:2126501591" 
                    className="flex items-center justify-center gap-3 w-full text-brand-navy font-bold py-5 rounded-2xl border-2 border-neutral-100 hover:bg-neutral-50 transition-all"
                  >
                    <Phone size={20} />
                    (212) 650-1591
                  </a>
                </div>
                <p className="text-[10px] text-neutral-400 text-center mt-8 uppercase tracking-widest font-bold">
                  99% Success Rate with NYC DOB Filings
                </p>
              </div>

              {/* ReHub Mini-Card */}
              <div className="bg-brand-navy p-10 rounded-[3rem] text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                <span className="text-[10px] font-bold text-brand-blue uppercase tracking-widest mb-6 inline-block">Portal Login</span>
                <h5 className="text-2xl font-extrabold mb-6 leading-tight tracking-tight">Real-time portfolio oversight via ReHub.</h5>
                <p className="text-gray-400 text-lg mb-10 font-light leading-relaxed">
                  Track your {service.title} status across all buildings in one dashboard.
                </p>
                <a 
                  href="https://re-hub-portal-landing-final.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brand-blue font-bold flex items-center gap-2 hover:gap-4 transition-all text-lg"
                >
                  Learn More <ArrowRight size={20} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
