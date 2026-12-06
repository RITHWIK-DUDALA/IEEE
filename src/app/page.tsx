import Link from "next/link";
import { ArrowRight, BookOpen, Wrench, Users, Presentation, Image as ImageIcon, Calendar, Lightbulb, Monitor, Globe, Mouse, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CircuitTrace } from "@/components/layout/circuit-trace";
import PixelBlast from "@/components/PixelBlast";
import { eventsData } from "@/data/events";
import ScrollReveal from "@/components/ScrollReveal";
import FlexCarousel from "@/components/FlexCarousel";
import { teamData } from "@/data/team";
import { getAvatarDataUrl } from "@/lib/avatar";
import AboutGallerySlider from "@/components/AboutGallerySlider";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen page-enter">
      {/* 1. Hero */}
      <section className="relative w-full min-h-screen pt-[120px] pb-16 lg:pt-0 lg:pb-0 lg:h-screen flex flex-col items-center justify-center bg-black overflow-hidden">
        {/* PixelBlast Background with Center Mask */}
        <div className="absolute inset-0 z-0 pointer-events-none" style={{ maskImage: 'radial-gradient(ellipse at center, transparent 20%, black 60%)', WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 20%, black 60%)' }}>
          <PixelBlast
            variant="square"
            pixelSize={4}
            color="#C88AFF"
            patternScale={2}
            patternDensity={1}
            pixelSizeJitter={0}
            enableRipples
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid={false}
            speed={0.5}
            edgeFade={0.25}
            transparent
            className=""
            style={{}}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-[1200px] mt-4 lg:mt-[72px]">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[84px] font-bold text-[#F8F7FC] leading-[1.05] tracking-tight mb-8 md:mb-10">
            Advancing Computing <br />
            for a <span className="text-[#B96CFF]">Better Tomorrow.</span>
          </h1>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-4 mb-10 md:mb-16 w-full sm:w-auto">
            <Link href="/events" className="group flex items-center justify-center h-[52px] md:h-[56px] w-full sm:w-auto px-8 rounded-full bg-[#B96CFF] text-[#F8F7FC] font-medium text-base transition-all hover:bg-[#C88AFF]" style={{ boxShadow: "0 0 20px rgba(185, 108, 255, 0.4)" }}>
              <Calendar className="w-4 h-4 mr-2" /> Discover Events <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          {/* Feature Row */}
          <div className="hidden md:flex flex-wrap justify-center gap-6 md:gap-12 text-left">
            <div className="flex items-center gap-4">
              <Users className="w-6 h-6 text-[#B9B3CC]" />
              <div className="text-[#B9B3CC] text-sm leading-tight">Student-led<br/>Community</div>
            </div>
            <div className="flex items-center gap-4">
              <Monitor className="w-6 h-6 text-[#B9B3CC]" />
              <div className="text-[#B9B3CC] text-sm leading-tight">Technical<br/>Workshops</div>
            </div>
            <div className="flex items-center gap-4">
              <Lightbulb className="w-6 h-6 text-[#B9B3CC]" />
              <div className="text-[#B9B3CC] text-sm leading-tight">Projects &<br/>Innovation</div>
            </div>
            <div className="flex items-center gap-4">
              <Globe className="w-6 h-6 text-[#B9B3CC]" />
              <div className="text-[#B9B3CC] text-sm leading-tight">Global Network<br/>with Us</div>
            </div>
          </div>
        </div>
        

      </section>

      {/* 2. About / Mission */}
      <section id="about" className="relative w-full py-16 md:py-24 bg-black overflow-hidden flex flex-col text-white border-t border-white/5">
        
        {/* Background Glowing Orbs */}
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#00A3FF] opacity-[0.15] blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#FF6B4A] opacity-[0.1] blur-[120px] rounded-full pointer-events-none"></div>

        {/* Dotted Grid Background */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}></div>

        {/* Main Content Container */}
        <div className="container mx-auto px-6 relative z-10 max-w-[1400px]">
          
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-12">
            
            {/* Left Column: Copy & CTA */}
            <div className="flex-1 w-full max-w-[600px] pt-12">
              
              <ScrollReveal>
              {/* Overline */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[#FF6B4A] text-xs font-mono">02</span>
                <div className="h-[1px] w-12 bg-[#FF6B4A]/50"></div>
                <span className="text-[#8E9CB0] text-[10px] tracking-[4px] uppercase font-mono">ABOUT</span>
              </div>
              
              {/* Headline */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-bold text-white leading-[1.05] tracking-tight mb-5 md:mb-6">
                A Community <br/>
                that Builds <br/>
                <span className="text-[#00A3FF]">What's</span> <span className="text-[#FF6B4A]">Next.</span>
              </h2>
              
              {/* Paragraph */}
              <p className="text-[#8E9CB0] text-lg max-w-[480px] leading-relaxed mb-10">
                Our organization empowers students to learn, collaborate and build technology for a better tomorrow.
              </p>
              </ScrollReveal>
              
              {/* CTA Row */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 md:mb-16 w-full sm:w-auto">
                <Link href="/about" className="group flex items-center justify-center h-[52px] md:h-[56px] w-full sm:w-auto px-8 rounded-full bg-[#FF6B4A] text-[#0B0912] font-semibold text-sm transition-all hover:bg-[#FF8367]">
                  Explore Our Story <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="#video" className="group flex items-center justify-center h-[52px] md:h-[56px] w-full sm:w-auto px-8 rounded-full border border-white/20 text-white font-medium text-sm transition-all hover:bg-white/5">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full border border-[#FF6B4A] text-[#FF6B4A] mr-3 group-hover:bg-[#FF6B4A] group-hover:text-[#0B0912] transition-colors">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 ml-0.5"><path d="M8 5v14l11-7z"/></svg>
                  </span>
                  Watch Video
                </Link>
              </div>
              
              {/* Stats Row */}
              <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-6 border-t border-white/10 pt-8 mt-auto">
                <div className="text-center pr-2 md:pr-6 md:border-r border-white/10 flex-1 md:flex-none">
                  <div className="text-3xl font-bold text-[#FF6B4A] mb-1">500+</div>
                  <div className="text-[#8E9CB0] text-[11px] uppercase tracking-wider font-medium">Members</div>
                </div>
                <div className="text-center px-2 md:px-6 md:border-r border-white/10 flex-1 md:flex-none">
                  <div className="text-3xl font-bold text-[#00A3FF] mb-1">50+</div>
                  <div className="text-[#8E9CB0] text-[11px] uppercase tracking-wider font-medium">Events</div>
                </div>
                <div className="text-center px-2 md:px-6 md:border-r border-white/10 flex-1 md:flex-none">
                  <div className="text-3xl font-bold text-[#FBBF24] mb-1">20+</div>
                  <div className="text-[#8E9CB0] text-[11px] uppercase tracking-wider font-medium">Projects</div>
                </div>
                <div className="text-center pl-2 md:pl-6 flex-1 md:flex-none">
                  <div className="text-[34px] font-bold text-[#10B981] mb-1 leading-none -mt-1 font-serif">∞</div>
                  <div className="text-[#8E9CB0] text-[11px] uppercase tracking-wider font-medium mt-1">Opportunities</div>
                </div>
              </div>
              
            </div>

            {/* Right Column: Sliding Photo Gallery */}
            <div className="flex-1 w-full min-w-0">
              <AboutGallerySlider />
            </div>
          </div>

        </div>
      </section>


      {/* 5. Team Preview */}
      <section className="py-24 md:py-32 bg-black border-t border-white/5 text-white relative overflow-hidden">
        <div className="absolute -left-20 top-40 w-[300px] h-[300px] bg-[#10B981] opacity-[0.05] blur-[100px] rounded-full pointer-events-none"></div>
        <CircuitTrace className="top-1/2 -translate-y-1/2 opacity-20 text-[#00A3FF]" />
        <div className="container mx-auto px-4 relative z-10">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl font-bold font-display mb-4">Meet the Team</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              The dedicated individuals working behind the scenes to bring you the best experience.
            </p>
          </ScrollReveal>

          {/* Interactive Carousel */}
          <div className="w-full h-[600px] relative mt-12 bg-transparent overflow-hidden rounded-2xl">
            <FlexCarousel
              items={[...teamData].sort((a, b) => {
                const order = ['SB', 'CS', 'WIE', 'PES', 'ComSoc', 'SPS', 'IAS', 'CASS', 'IES', 'CIS'];
                const idxA = order.indexOf(a.society);
                const idxB = order.indexOf(b.society);
                return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
              }).map((member) => ({
                src: member.image || getAvatarDataUrl(member.name, member.society),
                alt: member.name,
                title: member.name,
                subtitle: `${member.role} (${member.society})`
              }))}
              preset="liquid"
              intro="rise"
              cardHeight={0.6}
              gap={16}
              squeeze={0.1}
              focusOnClick
              captions
              fit="portrait"
              radius={8}
              lensWidth={1.1}
              lensHeight={1.1}
              tilt={62}
              roundness={1}
              bend={0.34}
              reach={0.38}
              curl="twist"
              dispersion={0.45}
              liquid={0}
              followCursor={false}
              autoplay="drift"
              autoplaySpeed={115}
              interval={4}
              captureWheel
            />
          </div>

          <div className="text-center mt-10">
            <Link href="/team" className="inline-flex items-center gap-2 text-sm text-[#8E9CB0] hover:text-white transition-colors font-mono tracking-wider border border-white/10 hover:border-white/30 px-6 py-2.5 rounded-full">
              View full team <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>



    </div>
  );
}
