
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import BlogPage from './pages/BlogPage';
import { Zap, Award, Cpu, ShieldCheck } from 'lucide-react';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Refined About Page component to match ReHub Aesthetic
const AboutPage = () => (
  <div className="bg-white">
    {/* About Hero */}
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-neutral-100">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold mb-8 border border-brand-blue/20">
              <Zap size={14} className="fill-brand-blue" />
              <span className="tracking-wide uppercase">Since 2011</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-brand-navy mb-8 tracking-tight leading-[1.05]">
              Decades of NYC <br/>
              <span className="text-brand-blue">Regulatory Trust.</span>
            </h1>
            <p className="text-xl text-neutral-500 max-w-xl leading-relaxed font-light">
              Redocs was founded to bridge the gap between complex NYC legislation and building management reality. We treat every asset with the same technical rigor as our own.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-brand-blue/5 rounded-full blur-[100px] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[3rem] shadow-2xl relative z-10 border-8 border-white" 
              alt="Architecture" 
            />
          </div>
        </div>
      </div>
    </section>

    {/* Values Section */}
    <section className="py-32 bg-neutral-50/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-extrabold text-brand-navy tracking-tight mb-6">Our DNA.</h2>
            <p className="text-xl text-neutral-500 font-light leading-relaxed">
              We operate at the intersection of professional engineering and modern SaaS technology.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { title: 'Trustworthy Practices', desc: 'Meticulous accuracy and reliable reporting integrated directly into your workflow.', icon: ShieldCheck },
              { title: 'Knowledgeable Expertise', desc: 'Deep understanding of NYC agencies (DOB, DEP, HPD) and evolving mandates.', icon: Award },
              { title: 'Precision Accuracy', desc: 'Rapid response times without compromising the technical integrity of our audits.', icon: Zap },
              { title: 'AI-Enhanced Service', desc: 'Leveraging our proprietary ReHub software to provide real-time portfolio oversight.', icon: Cpu }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-neutral-100 shadow-sm group hover:shadow-xl transition-all duration-500">
                <div className="w-14 h-14 bg-brand-blue/5 rounded-2xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <item.icon size={26} />
                </div>
                <h4 className="font-extrabold text-2xl text-brand-navy mb-3 tracking-tight">{item.title}</h4>
                <p className="text-neutral-500 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/services/:id" element={<ServiceDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
