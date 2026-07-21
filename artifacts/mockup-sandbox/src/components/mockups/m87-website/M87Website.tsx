import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronRight, Activity, ShieldAlert, Eye, Recycle, 
  Wind, Map, Video, Cpu, Server, Database, Globe, Network, ArrowRight,
  Phone, Mail, MapPin, Zap, Layers, BarChart, FileText, Download
} from 'lucide-react';
import './_group.css';

// --- LOGO COMPONENT ---
const M87Logo = ({ className = "w-10 h-10", spinSlow = true }: { className?: string, spinSlow?: boolean }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <defs>
      <radialGradient id="orange-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0" />
        <stop offset="60%" stopColor="#FF7A1A" stopOpacity="0" />
        <stop offset="85%" stopColor="#FF7A1A" stopOpacity="0.8" />
        <stop offset="95%" stopColor="#FF7A1A" stopOpacity="1" />
        <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0" />
      </radialGradient>
      <filter id="blur-glow">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      <filter id="blue-blur-glow">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* Accretion Disk (Outer Glow) */}
    <circle 
      cx="50" cy="50" r="45" 
      fill="url(#orange-glow)" 
      filter="url(#blur-glow)" 
      className={`origin-center ${spinSlow ? 'animate-[slowSpin_15s_linear_infinite]' : ''}`} 
    />
    
    {/* Event Horizon (The Black Hole) */}
    <circle cx="50" cy="50" r="26" fill="#050505" />
    <circle cx="50" cy="50" r="26" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    
    {/* Inner Orbiting Ring */}
    <ellipse 
      cx="50" cy="50" rx="36" ry="12" 
      fill="none" stroke="#FF7A1A" strokeWidth="0.5" 
      className={`origin-center ${spinSlow ? 'animate-[slowSpin_8s_linear_infinite]' : ''}`} 
      opacity="0.8"
      filter="url(#blur-glow)"
    />
    
    {/* Secondary Orbiting Ring */}
    <ellipse 
      cx="50" cy="50" rx="42" ry="16" 
      fill="none" stroke="#00B8FF" strokeWidth="0.3" 
      className={`origin-center ${spinSlow ? 'animate-[reverseSpin_25s_linear_infinite]' : ''}`} 
      opacity="0.5"
      filter="url(#blue-blur-glow)"
    />
  </svg>
);

// --- COUNTER COMPONENT ---
const Counter = ({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const totalFrames = duration * 60;
        const increment = end / totalFrames;
        
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 1000 / 60);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  
  return <span ref={ref} className="font-semibold text-m87-white tabular-nums">{count}{suffix}</span>;
}

// --- DATA ---
const solutions = [
  { icon: Activity, name: "FloodSense", desc: "Real-time flood prediction and city-wide drainage monitoring." },
  { icon: ShieldAlert, name: "SafeCity AI", desc: "AI-powered urban safety and crime prediction platform." },
  { icon: Eye, name: "CityVision", desc: "Computer vision analytics for smart city operations." },
  { icon: Recycle, name: "Smart Waste", desc: "IoT-connected intelligent waste management systems." },
  { icon: Wind, name: "Environmental Intelligence", desc: "Multi-source environmental monitoring and analytics." },
  { icon: Layers, name: "Digital Twin Platform", desc: "High-fidelity digital replicas of physical infrastructure." },
  { icon: Video, name: "AI Surveillance", desc: "Enterprise-grade intelligent video surveillance." },
  { icon: Server, name: "Enterprise AI", desc: "Custom AI solutions for large-scale operations." },
];

const industries = [
  "Government", "Oil & Gas", "Transportation", "Utilities", 
  "Agriculture", "Environment", "Emergency Management", 
  "Telecommunications", "Ports", "Smart Cities"
];

const techItems = ["AI", "ML", "Computer Vision", "IoT", "Satellite Data", "GIS", "Cloud Computing", "Edge AI", "LoRaWAN", "5G", "Digital Twins", "Blockchain"];

const projects = [
  {
    badge: "Smart City",
    title: "FloodSense Lagos",
    metric: "$2.3B",
    metricDesc: "saved in potential flood damage",
    desc: "Real-time flood monitoring across 500km² of metropolitan area integrating thousands of IoT sensors and satellite data.",
    tags: ["IoT", "AI", "GIS"]
  },
  {
    badge: "Government",
    title: "SafeCity Abuja",
    metric: "34%",
    metricDesc: "reduction in incident response time",
    desc: "AI surveillance network across 200+ strategic locations with automated threat detection.",
    tags: ["Computer Vision", "Edge AI"]
  },
  {
    badge: "Enterprise",
    title: "Digital Twin Port",
    metric: "28%",
    metricDesc: "increase in throughput efficiency",
    desc: "Complete port logistics digital twin modeling container flow and autonomous asset tracking.",
    tags: ["Digital Twin", "5G"]
  },
  {
    badge: "Agriculture",
    title: "Agricultural AI Initiative",
    metric: "23%",
    metricDesc: "yield improvement",
    desc: "Crop yield prediction across 50,000 farms using multispectral satellite imagery.",
    tags: ["Satellite Data", "ML"]
  }
];

const testimonials = [
  {
    quote: "M87's FloodSense platform gave our emergency management team capabilities we didn't think were possible. The accuracy is extraordinary.",
    name: "Director General",
    title: "National Emergency Management Agency"
  },
  {
    quote: "The AI surveillance and analytics platform transformed how we monitor and manage urban safety at scale.",
    name: "Commissioner of Police",
    title: "FCT Command"
  },
  {
    quote: "Their Digital Twin technology gave us real-time visibility into our entire port infrastructure for the first time.",
    name: "CEO",
    title: "National Port Authority"
  }
];


// --- MAIN PAGE COMPONENT ---
export function M87Website() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-m87-black text-m87-white m87-font min-h-[100dvh] selection:bg-m87-orange/30 selection:text-white font-light">
      
      {/* NAVIGATION */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled ? 'glass-panel !bg-m87-black/50 !border-white/5 py-4' : 'py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group">
            <M87Logo className="w-10 h-10 group-hover:scale-110 transition-transform duration-500" />
            <span className="text-xl font-medium tracking-wide">M87<span className="text-white/50">INTEL</span></span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Solutions', 'Industries', 'Projects', 'Innovation Lab', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm text-white/70 hover:text-white transition-colors relative group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-m87-orange transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <button className="glass-panel px-5 py-2.5 rounded-full text-sm font-medium hover:bg-white/10 transition-colors border-white/10 flex items-center gap-2">
              Contact Us
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <button className="md:hidden text-white/80" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-m87-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {['Solutions', 'Industries', 'Projects', 'Innovation Lab', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-2xl font-medium text-white/80 hover:text-white hover:text-gradient-orange transition-all"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-screen"
          style={{ backgroundImage: `url('/__mockup/images/m87-stars.jpg')` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-m87-black/50 to-m87-black"></div>
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_rgba(255,122,26,0.05)_0%,_transparent_60%)]"></div>

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center mt-20"
        >
          {/* Massive Animated Logo */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="mb-12 relative"
          >
            <M87Logo className="w-64 h-64 md:w-80 md:h-80 opacity-90" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-m87-orange/5 rounded-full blur-[100px] pointer-events-none"></div>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] mb-6"
          >
            Building Intelligence <br/>
            <span className="text-gradient-orange">Beyond Tomorrow.</span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-sm md:text-base lg:text-lg text-white/50 tracking-[0.2em] uppercase max-w-3xl font-medium leading-relaxed mb-12"
          >
            Artificial Intelligence • Smart Cities • IoT • Computer Vision <br className="hidden md:block" /> Geospatial Intelligence • Digital Infrastructure
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="bg-m87-orange text-m87-black font-semibold px-8 py-4 rounded-full hover:bg-m87-orange/90 transition-all orange-glow flex items-center gap-2 group">
              Explore Our Solutions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass-panel text-white font-medium px-8 py-4 rounded-full hover:bg-white/5 hover:border-white/20 transition-all">
              Request Executive Presentation
            </button>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 bg-m87-graphite relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-6 flex items-center gap-4">
            <div className="w-12 h-[1px] bg-m87-orange"></div>
            <span className="text-m87-orange uppercase tracking-widest text-sm font-semibold">About M87</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-24 max-w-5xl leading-tight">
            We engineer <span className="text-white/50">intelligent systems</span> that transform governments, cities, industries, and infrastructure.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { num: 50, suffix: "+", label: "AI Models Deployed" },
              { num: 2, suffix: "M+", label: "IoT Devices Linked" },
              { num: 120, suffix: "+", label: "Smart Infrastructure Projects" },
              { num: 94, suffix: "%", label: "Prediction Accuracy" },
              { num: 35, suffix: "+", label: "Enterprise Solutions" }
            ].map((stat, i) => (
              <div key={i} className="glass-panel p-6 rounded-2xl border-t-2 border-t-m87-orange/50 flex flex-col justify-between h-40 group hover:bg-white/[0.02] transition-colors">
                <div className="text-4xl font-bold text-gradient-orange mb-2">
                  <Counter end={stat.num} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-white/60 group-hover:text-white/90 transition-colors leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTIONS SECTION */}
      <section id="solutions" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <div className="w-12 h-[1px] bg-m87-blue"></div>
                <span className="text-m87-blue uppercase tracking-widest text-sm font-semibold">Core Capabilities</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-medium">Our Solutions</h2>
            </div>
            <button className="text-white/60 hover:text-white flex items-center gap-2 group transition-colors">
              View all solutions <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((sol, i) => (
              <div key={i} className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col items-start group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-m87-orange/50 group-hover:bg-m87-orange/10 transition-colors">
                  <sol.icon className="w-6 h-6 text-white/70 group-hover:text-m87-orange transition-colors" />
                </div>
                <h3 className="text-xl font-medium mb-3">{sol.name}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-6 flex-grow">{sol.desc}</p>
                <div className="w-full h-[1px] bg-white/10 mb-4 group-hover:bg-m87-orange/30 transition-colors"></div>
                <button className="text-xs font-semibold uppercase tracking-wider text-white/40 group-hover:text-m87-orange transition-colors flex items-center gap-2">
                  Explore <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOODSENSE SHOWCASE */}
      <section className="py-32 bg-m87-black border-y border-white/5 overflow-hidden relative">
        {/* Background Dashboard Mockup Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105 animate-[floatY_20s_ease-in-out_infinite]"
          style={{ backgroundImage: `url('/__mockup/images/m87-city.jpg')` }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-m87-black via-m87-black/80 to-transparent"></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-m87-black via-transparent to-m87-black"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
          <div className="mb-6 px-4 py-1.5 rounded-full border border-m87-orange/30 bg-m87-orange/10 text-m87-orange text-xs font-bold tracking-widest uppercase inline-block">
            Featured Platform
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-center">
            Flood<span className="text-m87-orange">Sense</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl text-center mb-16">
            The world's most advanced real-time flood prediction and city-wide drainage monitoring system, powered by multi-modal AI and massive IoT networks.
          </p>

          {/* Abstract Dashboard UI */}
          <div className="w-full max-w-5xl aspect-video glass-panel rounded-3xl border-white/20 p-6 flex flex-col shadow-2xl relative overflow-hidden group">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            
            {/* Animated Nodes & Paths */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 500">
              <path d="M100,400 Q250,200 400,300 T800,100" fill="none" stroke="rgba(255,122,26,0.3)" strokeWidth="2" className="animate-dash" strokeDasharray="10 10" />
              <path d="M200,450 Q450,400 600,200 T900,300" fill="none" stroke="rgba(0,184,255,0.3)" strokeWidth="2" className="animate-dash" strokeDasharray="15 15" />
              
              <circle cx="100" cy="400" r="4" fill="#FF7A1A" className="animate-[dataPulse_2s_infinite]" />
              <circle cx="400" cy="300" r="6" fill="#FF7A1A" className="animate-[dataPulse_2s_infinite_0.5s]" />
              <circle cx="800" cy="100" r="8" fill="#FF7A1A" className="animate-[dataPulse_2s_infinite_1s] orange-glow" />
              
              <circle cx="200" cy="450" r="4" fill="#00B8FF" className="animate-[dataPulse_3s_infinite]" />
              <circle cx="600" cy="200" r="6" fill="#00B8FF" className="animate-[dataPulse_3s_infinite_1s]" />
              <circle cx="900" cy="300" r="5" fill="#00B8FF" className="animate-[dataPulse_3s_infinite_2s]" />
            </svg>

            {/* UI Cards */}
            <div className="relative z-10 flex justify-between items-start w-full">
              <div className="glass-panel bg-m87-black/50 px-4 py-3 rounded-xl border-white/10 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Real-time Alerts</div>
                  <div className="text-sm font-semibold text-red-400">High Risk Sector 4</div>
                </div>
              </div>
              <div className="glass-panel bg-m87-black/50 px-4 py-3 rounded-xl border-white/10 flex items-center gap-3">
                <Database className="w-4 h-4 text-m87-blue" />
                <div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Sensor Network</div>
                  <div className="text-sm font-semibold">12,402 Active Nodes</div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-auto flex justify-center w-full">
               <div className="glass-panel bg-m87-black/80 w-full max-w-lg p-6 rounded-2xl border-t border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-sm font-semibold mb-4 uppercase tracking-wider text-center">Command Center Metrics</div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/60">Drainage Capacity</span>
                        <span className="text-m87-orange">84%</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-m87-orange rounded-full" 
                          initial={{ width: "0%" }}
                          whileInView={{ width: "84%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/60">AI Confidence Score</span>
                        <span className="text-m87-blue">97.2%</span>
                      </div>
                      <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-m87-blue rounded-full" 
                          initial={{ width: "0%" }}
                          whileInView={{ width: "97.2%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.7 }}
                        />
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          <button className="mt-12 bg-m87-orange text-m87-black font-semibold px-8 py-4 rounded-full hover:bg-m87-orange/90 transition-all orange-glow w-full md:w-auto text-center">
            Explore FloodSense Platform
          </button>
        </div>
      </section>

      {/* INDUSTRIES SECTION */}
      <section id="industries" className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-4xl font-medium text-center mb-16">Industries We Serve</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
            {industries.map((industry) => (
              <div 
                key={industry}
                className="px-6 py-4 glass-panel rounded-full text-white/70 hover:text-white hover:border-m87-orange/50 hover:bg-m87-orange/5 transition-all cursor-pointer text-sm font-medium tracking-wide whitespace-nowrap"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INNOVATION LAB */}
      <section id="innovation-lab" className="py-40 bg-m87-graphite relative overflow-hidden">
        {/* Animated Background */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="neural-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00B8FF" stopOpacity="0"/>
              <stop offset="50%" stopColor="#00B8FF" stopOpacity="1"/>
              <stop offset="100%" stopColor="#00B8FF" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0,20 Q30,50 60,10 T100,80" fill="none" stroke="url(#neural-grad)" strokeWidth="0.2" className="animate-[dashAnim_20s_linear_infinite]" strokeDasharray="5 5" />
          <path d="M0,80 Q40,90 50,40 T100,30" fill="none" stroke="url(#neural-grad)" strokeWidth="0.1" className="animate-[dashAnim_15s_linear_infinite]" strokeDasharray="3 7" />
          <path d="M20,0 Q60,40 30,80 T80,100" fill="none" stroke="url(#neural-grad)" strokeWidth="0.15" className="animate-[dashAnim_25s_linear_infinite_reverse]" strokeDasharray="4 6" />
        </svg>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,184,255,0.05)_0%,_transparent_70%)]"></div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <div className="mb-6 inline-block">
            <span className="text-m87-blue uppercase tracking-[0.3em] text-xs font-bold px-4 py-2 border border-m87-blue/30 rounded-full bg-m87-blue/5">
              Innovation Lab
            </span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-semibold leading-tight mb-16 text-gradient-blue">
            "We don't build software. <br/> We build intelligence."
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {["Neural Networks", "Digital Twins", "Satellite Intelligence", "Autonomous Systems", "Computer Vision", "Edge AI"].map((area) => (
              <div key={area} className="glass-panel glass-panel-blue px-5 py-2.5 rounded-lg text-sm font-medium text-white/80 border-white/5 backdrop-blur-md">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES (ORBIT) SECTION */}
      <section className="py-40 bg-m87-black overflow-hidden relative flex flex-col items-center">
        <div className="mb-20 text-center z-10 relative">
          <h2 className="text-4xl md:text-5xl font-medium mb-4">Powered By</h2>
          <p className="text-white/50 max-w-xl mx-auto">The unified technology stack driving the next generation of institutional intelligence.</p>
        </div>

        <div className="relative w-[300px] h-[300px] md:w-[600px] md:h-[600px] border border-white/5 rounded-full flex items-center justify-center">
          {/* Inner Decorative Rings */}
          <div className="absolute w-[200px] h-[200px] md:w-[400px] md:h-[400px] border border-white/5 rounded-full border-dashed" />
          <div className="absolute w-[100px] h-[100px] md:w-[200px] md:h-[200px] border border-white/[0.02] rounded-full" />
          
          {/* Central Logo */}
          <M87Logo className="w-20 h-20 md:w-32 md:h-32 absolute z-10" spinSlow={true} />

          {/* Orbiting Tech Items */}
          {techItems.map((tech, i) => {
            const angle = i * (360 / techItems.length);
            return (
              <div 
                key={tech} 
                className="absolute z-20"
                style={{ 
                  '--start-deg': `${angle}deg`,
                  '--radius': 'var(--orbit-radius, 300px)',
                  animation: 'orbitVar 60s linear infinite'
                } as React.CSSProperties}
              >
                {/* Responsive radius via media query would be ideal, using inline styles for a quick hack: */}
                <style>{`
                  @media (max-width: 768px) {
                    div[style*="--start-deg: ${angle}deg"] {
                      --radius: 150px !important;
                    }
                  }
                `}</style>
                <div className="glass-panel px-4 py-2 rounded-full text-xs md:text-sm text-[#F7F7F7] whitespace-nowrap shadow-[0_0_15px_rgba(255,122,26,0.1)] border-white/10 bg-m87-black/80 hover:border-m87-orange/50 transition-colors">
                  {tech}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-32 bg-m87-graphite border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="mb-4 flex items-center gap-4">
                <div className="w-12 h-[1px] bg-white/20"></div>
                <span className="text-white/50 uppercase tracking-widest text-sm font-semibold">Impact</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-medium">Featured Projects</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, i) => (
              <div key={i} className="glass-panel p-8 md:p-10 rounded-2xl group hover:bg-white/[0.02] transition-all flex flex-col border-white/5 hover:border-white/20">
                <div className="mb-6 flex justify-between items-start">
                  <span className="text-xs font-bold uppercase tracking-wider text-m87-orange bg-m87-orange/10 px-3 py-1 rounded-full">
                    {project.badge}
                  </span>
                  <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-m87-orange group-hover:-rotate-45 transition-all" />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-medium mb-8 group-hover:text-gradient-orange transition-all">{project.title}</h3>
                
                <div className="mb-8">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{project.metric}</div>
                  <div className="text-sm text-white/50 uppercase tracking-wide">{project.metricDesc}</div>
                </div>

                <p className="text-white/60 mb-8 leading-relaxed flex-grow">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/10">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs text-white/40 bg-white/5 px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-32 bg-m87-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-medium">Trusted By Leaders</h2>
        </div>

        <div className="flex overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar pl-6 md:pl-12 lg:pl-[max(3rem,calc((100vw-80rem)/2))] gap-6">
          {testimonials.map((test, i) => (
            <div key={i} className="min-w-[320px] md:min-w-[450px] max-w-lg glass-panel p-8 md:p-10 rounded-2xl snap-center shrink-0 flex flex-col justify-between relative group hover:border-white/20 transition-all">
              <div className="absolute top-8 left-8 text-6xl text-m87-orange/10 font-serif leading-none rotate-180 group-hover:text-m87-orange/20 transition-colors">"</div>
              <p className="text-lg md:text-xl text-white/80 leading-relaxed relative z-10 font-light mb-10 italic">
                "{test.quote}"
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 flex items-center justify-center text-m87-orange font-bold text-xl">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-white">{test.name}</div>
                  <div className="text-sm text-white/50">{test.title}</div>
                </div>
              </div>
            </div>
          ))}
          {/* Spacer for padding on the right end of the scroll */}
          <div className="min-w-[1px] shrink-0"></div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 bg-m87-graphite border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column: Form */}
            <div>
              <h2 className="text-4xl md:text-5xl font-medium mb-6">Let's Build the Future Together.</h2>
              <p className="text-white/50 mb-12 text-lg">
                Partner with M87 Intelligence to deploy transformative, institutional-grade AI and infrastructure solutions.
              </p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Full Name</label>
                    <input type="text" className="w-full bg-m87-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-m87-orange/50 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Organization</label>
                    <input type="text" className="w-full bg-m87-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-m87-orange/50 transition-colors" placeholder="Government / Enterprise" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Official Email</label>
                  <input type="email" className="w-full bg-m87-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-m87-orange/50 transition-colors" placeholder="j.doe@organization.gov" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-white/50 pl-1">Inquiry / Objective</label>
                  <textarea rows={4} className="w-full bg-m87-black/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-m87-orange/50 transition-colors resize-none" placeholder="Describe your operational needs..." />
                </div>
                <button className="w-full bg-m87-orange text-m87-black font-semibold px-8 py-4 rounded-xl hover:bg-m87-orange/90 transition-all orange-glow flex justify-center items-center gap-2">
                  Submit Inquiry <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Right Column: Info & CTAs */}
            <div className="flex flex-col justify-center space-y-6 lg:pl-12">
              <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 border-white/5 hover:border-white/20 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-m87-orange/10 group-hover:text-m87-orange transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/50 mb-1">Direct Communications</div>
                  <div className="text-lg font-medium">intelligence@m87.ai</div>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 border-white/5 hover:border-white/20 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-m87-blue/10 group-hover:text-m87-blue transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-white/50 mb-1">Global Headquarters</div>
                  <div className="text-lg font-medium">Lagos, Nigeria | Global Operations</div>
                </div>
              </div>

              <div className="my-8 w-full h-[1px] bg-white/10"></div>

              <button className="glass-panel w-full py-5 rounded-2xl border-white/10 hover:bg-white/5 hover:border-white/30 transition-all flex items-center justify-center gap-3 font-medium">
                <Zap className="w-5 h-5 text-m87-orange" /> Schedule Executive Presentation
              </button>

              <button className="glass-panel w-full py-5 rounded-2xl border-white/10 hover:bg-white/5 hover:border-white/30 transition-all flex items-center justify-center gap-3 font-medium">
                <Download className="w-5 h-5 text-white/50" /> Download Company Profile
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-m87-black pt-32 pb-12 relative overflow-hidden flex flex-col items-center border-t border-white/10">
        {/* Glow behind logo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-m87-orange/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <M87Logo className="w-32 h-32 mb-12 relative z-10" />
        
        <div className="text-center text-3xl md:text-5xl font-bold tracking-tight text-white/20 leading-tight mb-16 relative z-10">
          <span className="hover:text-white transition-colors cursor-default">See Farther.</span><br/>
          <span className="hover:text-white transition-colors cursor-default">Think Deeper.</span><br/>
          <span className="hover:text-gradient-orange transition-colors cursor-default">Build Intelligence.</span>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-white/50 font-medium tracking-wide mb-16 relative z-10">
          {['Solutions', 'Industries', 'Innovation Lab', 'Careers', 'Privacy Policy', 'Terms of Service'].map((link) => (
            <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
          ))}
        </div>

        <div className="text-xs text-white/30 relative z-10">
          &copy; {new Date().getFullYear()} M87 Intelligence. All rights reserved.
        </div>
      </footer>
      
      {/* Helper utility for hide-scrollbar */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
