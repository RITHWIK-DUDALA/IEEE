import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: "About | IEEE CS Storyboard",
  description: "The story of IEEE Computer Society.",
};

const storyFrames = [
  {
    id: "01",
    title: "The Inception.",
    quote: "A quiet room, a loud idea.",
    description: "It started with a simple idea: to bridge the gap between theoretical computer science and real-world software engineering. A small group of passionate students gathered, driven by curiosity and the desire to build something greater than themselves.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    alignment: "left",
  },
  {
    id: "02",
    title: "The Grind.",
    quote: "Late nights, cold coffee, infinite loops.",
    description: "Late-night debugging sessions, endless cups of coffee, and the first few technical workshops. We began cultivating a culture of open-source contribution and peer-to-peer mentorship, laying the bricks for a robust technical community.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    alignment: "right",
  },
  {
    id: "03",
    title: "The Scale.",
    quote: "From meetups to movements.",
    description: "The community exploded. We transitioned from small meetups to hosting massive hackathons like Nexora. We became a hub for future technologists, fostering innovation and helping members secure placements at top-tier tech giants.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop",
    alignment: "left",
  },
  {
    id: "04",
    title: "The Frontier.",
    quote: "Writing the future's source code.",
    description: "Our journey has just begun. As we dive into the realms of Generative AI, Web3, and Quantum Computing, IEEE CS remains at the bleeding edge. We aren't just adapting to the future; we are actively building it.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    alignment: "right",
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-[#EAEAEA] selection:bg-[#B96CFF]/30 relative">
      
      {/* Global Noise Overlay for that cinematic/vintage aesthetic */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-20 mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>

      {/* Hero Section */}
      <section className="relative w-full h-[90vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Background Hero Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
            alt="Abstract dark landscape" 
            className="w-full h-full object-cover opacity-40 scale-105 transform origin-center animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <p className="text-[11px] tracking-[0.3em] uppercase font-mono text-[#B96CFF] mb-8">Chapter I &bull; Origins</p>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 tracking-tight text-white" style={{ fontFamily: 'Georgia, serif' }}>
            THE <span className="italic text-[#B96CFF]/90">STORY</span> OF US.
          </h1>
          <p className="text-sm md:text-base font-serif italic text-white/60 max-w-md mx-auto">
            "A story about uncertainty, direction, and the platform that slowly changed everything."
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
          <span className="text-[10px] uppercase font-mono tracking-widest">Scroll</span>
        </div>
      </section>

      {/* Storyboard Sections */}
      <section className="relative z-10 py-32 flex flex-col gap-32 md:gap-48 px-4 md:px-12 max-w-7xl mx-auto">
        {storyFrames.map((frame, index) => (
          <div key={frame.id} className={`relative flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${frame.alignment === 'right' ? 'md:flex-row-reverse' : ''}`}>
            
            {/* Image Block */}
            <div className="w-full md:w-3/5 relative group">
              <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-sm">
                <img 
                  src={frame.image} 
                  alt={frame.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/20 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
              </div>
              
              {/* Floating Decorative Element (like the mini photos/typography cards in the reference) */}
              <div className={`absolute -bottom-8 ${frame.alignment === 'right' ? '-left-8' : '-right-8'} w-32 h-40 bg-[#111] border border-white/10 hidden md:flex flex-col justify-between p-4 shadow-2xl z-20`}>
                <span className="text-[10px] uppercase tracking-widest text-white/40">{frame.id}</span>
                <span className="font-serif text-4xl text-white/20 italic">"</span>
              </div>
            </div>

            {/* Content Block */}
            <div className="w-full md:w-2/5 flex flex-col justify-center">
              {/* Small floating dark card (Pinterest aesthetic) */}
              <div className={`bg-[#0d0d0d] border border-white/10 p-8 md:p-10 shadow-2xl relative z-10 ${frame.alignment === 'right' ? 'md:-mr-20' : 'md:-ml-20'}`}>
                
                <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                  <span className="text-[10px] font-mono tracking-widest text-[#B96CFF]">SCENE {frame.id}</span>
                  <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase">Log / {index + 1}</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                  {frame.title}
                </h2>
                
                <p className="font-serif italic text-white/60 mb-6 text-sm">
                  {frame.quote}
                </p>
                
                <p className="text-sm leading-relaxed text-white/70 font-sans font-light">
                  {frame.description}
                </p>
                
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-[1px] w-12 bg-[#B96CFF]/50"></div>
                  <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono">IEEE CS</span>
                </div>
              </div>
            </div>

          </div>
        ))}
      </section>

      {/* Footer Manifesto Section */}
      <section className="py-32 px-4 relative overflow-hidden border-t border-white/5 bg-black">
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 text-white" style={{ fontFamily: 'Georgia, serif' }}>
            Ready to <span className="italic text-[#B96CFF]">create</span> with us?
          </h2>
          <p className="text-white/50 font-serif italic mb-12 text-lg">
            "Bridging the gap between online and offline, where real bonds are forged and nurtured."
          </p>
          <Link href="/events" className="inline-block px-8 py-3 rounded-full bg-white text-black font-mono text-xs uppercase tracking-widest hover:bg-[#B96CFF] hover:text-white transition-colors duration-300">
            Join the Community &#8599;
          </Link>
        </div>
      </section>

    </div>
  );
}
