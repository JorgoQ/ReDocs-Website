
import React from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, ExternalLink } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const REHUB_PORTAL_URL = "https://re-hub-portal-landing-final.vercel.app/";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-extrabold text-brand-navy mb-6">Talk to an Expert.</h1>
          <p className="text-xl text-neutral-600">
            Get a tailored compliance strategy for your building portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-neutral-50 p-8 rounded-3xl border border-neutral-200">
              <h3 className="text-2xl font-bold text-brand-navy mb-8">Contact Info</h3>
              <div className="space-y-6">
                <a href="tel:2126501591" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Phone</p>
                    <p className="text-lg font-bold text-brand-navy">(212) 650-1591</p>
                  </div>
                </a>
                <a href="mailto:sales@redocs.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Email</p>
                    <p className="text-lg font-bold text-brand-navy">sales@redocs.com</p>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-blue">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Office</p>
                    <p className="text-lg font-bold text-brand-navy">500 Mamaroneck Ave, Harrison, NY</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-navy p-8 rounded-3xl text-white shadow-xl">
              <h4 className="text-xl font-bold mb-4">ReHub Portal</h4>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">Existing clients can access their compliance ecosystem via our proprietary SaaS dashboard.</p>
              <a 
                href={REHUB_PORTAL_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-brand-blue hover:bg-blue-600 text-white py-3 rounded-xl font-bold transition-all"
              >
                Enter Portal <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            {!submitted ? (
              <div className="bg-white p-10 rounded-3xl shadow-xl border border-neutral-100">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-brand-navy uppercase tracking-widest">Full Name*</label>
                    <input required type="text" className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-brand-navy uppercase tracking-widest">Email Address*</label>
                    <input required type="email" className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[11px] font-bold text-brand-navy uppercase tracking-widest">Interested in...</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                      {['LL97', 'LL87', 'LL84', 'Lead Paint', 'Mold', 'LL152'].map(service => (
                        <label key={service} className="flex items-center gap-2 cursor-pointer group">
                          <input type="checkbox" className="w-5 h-5 rounded border-neutral-300 text-brand-blue focus:ring-brand-blue" />
                          <span className="text-neutral-600 group-hover:text-brand-navy transition-colors">{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[11px] font-bold text-brand-navy uppercase tracking-widest">Message</label>
                    <textarea rows={4} className="w-full px-5 py-4 rounded-xl border border-neutral-200 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 outline-none transition-all" placeholder="Tell us about your building portfolio..."></textarea>
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button type="submit" className="w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-xl hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3">
                      <span>Send Inquiry</span>
                      <Send size={20} />
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-brand-success/10 border border-brand-success/30 p-12 rounded-3xl text-center">
                <div className="w-20 h-20 bg-brand-success text-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h2 className="text-3xl font-bold text-brand-navy mb-4">Message Received.</h2>
                <p className="text-lg text-neutral-600 mb-8">One of our specialists will be in touch shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-brand-blue font-bold hover:underline">Send another</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
