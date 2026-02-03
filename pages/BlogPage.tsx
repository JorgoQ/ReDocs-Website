
import React, { useState } from 'react';
import { Search, ArrowRight, Zap } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

const BlogPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = BLOG_POSTS.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white">
      {/* Blog Hero - White Aesthetic */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-brand-blue/10 text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold mb-8 border border-brand-blue/20">
              <Zap size={14} className="fill-brand-blue" />
              <span className="tracking-wide uppercase">The Redocs Roundtable</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold text-brand-navy mb-8 tracking-tight leading-[1.05]">
              Insights for NYC <br/>
              <span className="text-brand-blue">Asset Protection.</span>
            </h1>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Decoding complex legislation and building operational strategies for the modern NYC real estate environment.
            </p>
            
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute inset-0 bg-brand-blue/5 rounded-2xl blur-xl group-focus-within:bg-brand-blue/10 transition-all"></div>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search articles, laws, or roundtable episodes..."
                  className="w-full bg-white border border-neutral-200 rounded-2xl px-10 py-6 pl-16 text-brand-navy text-lg focus:outline-none focus:ring-4 focus:ring-brand-blue/10 shadow-lg shadow-black/5 transition-all font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400" size={26} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-neutral-50/50">
        <div className="container mx-auto px-6">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
              {filteredPosts.map((post) => (
                <div key={post.id} className="group cursor-pointer flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-neutral-100 hover:shadow-2xl transition-all duration-500 p-4">
                  <div className="overflow-hidden rounded-[2rem] mb-8 aspect-[16/10] relative shadow-inner bg-neutral-100">
                    <img 
                      src={post.imageUrl} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      alt={post.title} 
                    />
                    <div className="absolute top-6 left-6 bg-brand-navy text-white text-[10px] font-bold px-4 py-2 rounded-xl uppercase tracking-[0.15em] shadow-2xl">
                      {post.category}
                    </div>
                  </div>
                  <div className="px-6 pb-8 flex-grow flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                       <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">{post.date}</span>
                       <div className="w-1 h-1 bg-neutral-300 rounded-full"></div>
                       <span className="text-[11px] font-bold text-brand-blue uppercase tracking-widest">5 min read</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-brand-navy mb-5 group-hover:text-brand-blue transition-colors line-clamp-2 tracking-tight">
                      {post.title}
                    </h2>
                    <p className="text-neutral-500 leading-relaxed mb-8 line-clamp-3 font-light text-lg">
                      {post.excerpt}
                    </p>
                    <div className="mt-auto">
                      <button className="flex items-center gap-3 text-brand-blue font-extrabold group-hover:gap-5 transition-all uppercase text-xs tracking-[0.2em]">
                        Read Entry <ArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white rounded-[3rem] border border-neutral-100 shadow-sm">
              <p className="text-2xl text-neutral-400 font-light italic">No articles found matching your criteria.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-6 bg-brand-blue text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition-all"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-brand-navy rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden text-center max-w-6xl mx-auto shadow-2xl">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-blue rounded-full blur-[100px] opacity-20"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Stay Ahead of NYC Laws.</h2>
              <p className="text-xl text-gray-400 mb-10 font-light leading-relaxed">
                Join our private roundtable newsletter for monthly insights into Local Law 97, 87, and future NYC mandates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your professional email" 
                  className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                />
                <button className="bg-brand-blue text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
