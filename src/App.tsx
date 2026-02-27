import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />
      <main>
        <Hero />
        <Services />
        
        {/* About Section / Brand Philosophy */}
        <section id="about" className="py-24 bg-zinc-950 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-square rounded-3xl overflow-hidden border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/nexus-agency/800/800" 
                    alt="Nexus Team" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-emerald-500 p-8 rounded-2xl hidden md:block">
                  <p className="text-black font-bold text-2xl leading-tight">
                    Results <br /> Driven.
                  </p>
                </div>
              </div>
              <div>
                <h2 className="text-4xl font-bold mb-6">The Nexus Philosophy</h2>
                <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                  We believe that in a digital-first world, attention is the new currency. But attention without conversion is just noise. 
                </p>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                  Nexus was founded on the principle that marketing should be a profit center, not an expense. We combine psychological triggers with advanced automation to build brands that don't just survive, but dominate.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-emerald-400 font-bold text-xl mb-2">98%</h4>
                    <p className="text-zinc-500 text-sm">Client Retention Rate</p>
                  </div>
                  <div>
                    <h4 className="text-emerald-400 font-bold text-xl mb-2">150+</h4>
                    <p className="text-zinc-500 text-sm">Successful Campaigns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
