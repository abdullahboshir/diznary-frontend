"use client";

import { useState, useEffect, useRef } from 'react';
import { Code, Palette, TrendingUp, Smartphone, Search, BarChart, Target, Users, CheckCircle, ArrowRight, Zap, Shield } from 'lucide-react';

const Services = () => {
  const [currentService, setCurrentService] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const services = [
    {
      id: 0,
      title: "Web Development",
      description: "Crafting high-performance, responsive websites and web applications that drive engagement and conversions.",
      icon: Code,
      features: [
        "Responsive Web Design",
        "E-commerce Solutions",
        "Custom Web Applications",
        "CMS Development",
        "API Integration",
        "Performance Optimization"
      ],
      stats: { projects: 150, satisfaction: 98 },
      color: "from-white to-gray-300"
    },
    {
      id: 1,
      title: "Brand Identity",
      description: "Creating compelling brand identities that resonate with your audience and stand out in the market.",
      icon: Palette,
      features: [
        "Logo Design",
        "Brand Guidelines",
        "Visual Identity",
        "Brand Strategy",
        "Packaging Design",
        "Brand Collateral"
      ],
      stats: { projects: 85, satisfaction: 97 },
      color: "from-gray-200 to-white"
    },
    {
      id: 2,
      title: "Digital Marketing",
      description: "Strategic digital marketing campaigns that increase visibility, engagement, and ROI.",
      icon: TrendingUp,
      features: [
        "SEO Optimization",
        "Social Media Marketing",
        "Content Strategy",
        "PPC Campaigns",
        "Email Marketing",
        "Analytics & Reporting"
      ],
      stats: { projects: 200, satisfaction: 95 },
      color: "from-white to-gray-300"
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "User-centered design solutions that enhance user experience and drive business growth.",
      icon: Smartphone,
      features: [
        "User Research",
        "Wireframing & Prototyping",
        "UI Design",
        "User Testing",
        "Design Systems",
        "Mobile App Design"
      ],
      stats: { projects: 120, satisfaction: 99 },
      color: "from-gray-200 to-white"
    }
  ];

  const nextService = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newIndex = (currentService + 1) % services.length;
    
    setTimeout(() => {
      setCurrentService(newIndex);
      setIsAnimating(false);
    }, 600);
  };

  const prevService = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newIndex = currentService === 0 ? services.length - 1 : currentService - 1;
    
    setTimeout(() => {
      setCurrentService(newIndex);
      setIsAnimating(false);
    }, 600);
  };

  const goToService = (index: number) => {
    if (isAnimating || index === currentService) return;
    
    setIsAnimating(true);
    
    setTimeout(() => {
      setCurrentService(index);
      setIsAnimating(false);
    }, 600);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && !isAnimating) {
      autoPlayIntervalRef.current = setInterval(() => {
        nextService();
      }, 5000);
    } else if (autoPlayIntervalRef.current) {
      clearInterval(autoPlayIntervalRef.current);
    }

    return () => {
      if (autoPlayIntervalRef.current) {
        clearInterval(autoPlayIntervalRef.current);
      }
    };
  }, [isAutoPlaying, isAnimating]);

  // OPTIMIZED CSS ANIMATIONS
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes slideInRight {
        0% {
          opacity: 0;
          transform: translateX(30px);
        }
        100% {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes slideInLeft {
        0% {
          opacity: 0;
          transform: translateX(-30px);
        }
        100% {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes fadeInUp {
        0% {
          opacity: 0;
          transform: translateY(20px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .gpu-layer {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
      }
      
      .slide-in-right {
        animation: slideInRight 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform: translateZ(0);
        backface-visibility: hidden;
      }
      
      .slide-in-left {
        animation: slideInLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform: translateZ(0);
        backface-visibility: hidden;
      }
      
      .fade-in-up {
        animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      
      .stat-counter {
        transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const currentServiceData = services[currentService];
  const Icon = currentServiceData.icon;

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* ==================== ANIMATED BACKGROUND ==================== */}
      <div className="absolute inset-0">
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, white 1px, transparent 1px),
                linear-gradient(to bottom, white 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </div>
        
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gray-900" />
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-black" />
        
        {/* Animated floating elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-800/20 rounded-full blur-3xl" />
      </div>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* HEADER SECTION */}
        <header className="text-center mb-16 fade-in-up">
          <p className="text-sm tracking-widest uppercase text-white/70 mb-4">OUR EXPERTISE</p>
          <h1 className="text-6xl md:text-7xl font-bold leading-tight">
            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Services That
            </span>
            <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mt-2">
              Drive Success
            </span>
          </h1>
          <p className="text-xl text-white/70 mt-6 max-w-3xl mx-auto">
            We deliver exceptional digital solutions through our specialized services, 
            each designed to elevate your brand and accelerate growth.
          </p>
          
          {/* Progress indicator */}
          <div className="flex justify-center mt-8">
            <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-white to-gray-400 transition-all duration-500"
                style={{ width: `${((currentService + 1) / services.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        {/* ==================== SERVICES SHOWCASE ==================== */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          
          {/* LEFT COLUMN - SERVICE DETAILS */}
          <div className="relative">
            {/* Service Navigation */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <button
                  onClick={prevService}
                  disabled={isAnimating}
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all disabled:opacity-30"
                >
                  <ArrowRight className="w-5 h-5 rotate-180" />
                </button>
                <button
                  onClick={nextService}
                  disabled={isAnimating}
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all disabled:opacity-30"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={toggleAutoPlay}
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all"
                >
                  {isAutoPlaying ? (
                    <span className="text-xs font-medium">Pause</span>
                  ) : (
                    <span className="text-xs font-medium">Play</span>
                  )}
                </button>
              </div>
              
              <div className="text-sm text-white/60">
                <span className="text-white font-bold">{currentService + 1}</span>
                <span className="mx-2">/</span>
                <span>{services.length}</span>
              </div>
            </div>

            {/* Current Service Details */}
            <div className={`${isAnimating ? 'slide-in-right' : ''}`}>
              {/* Service Icon & Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
                  <Icon className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {currentServiceData.title}
                  </h2>
                  <p className="text-white/60 text-sm mt-1">
                    Service {currentService + 1} of {services.length}
                  </p>
                </div>
              </div>

              {/* Service Description */}
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                {currentServiceData.description}
              </p>

              {/* Features List */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {currentServiceData.features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all group"
                  >
                    <CheckCircle className="w-4 h-4 text-white/60 group-hover:text-white" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex gap-8 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-center">
                  <div className="text-3xl font-bold stat-counter">
                    {currentServiceData.stats.projects}+
                  </div>
                  <div className="text-sm text-white/60 mt-1">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold stat-counter">
                    {currentServiceData.stats.satisfaction}%
                  </div>
                  <div className="text-sm text-white/60 mt-1">Satisfaction</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold stat-counter">
                    24/7
                  </div>
                  <div className="text-sm text-white/60 mt-1">Support</div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="mt-8 px-8 py-4 bg-gradient-to-r from-white to-gray-300 text-black font-semibold rounded-full hover:from-gray-200 hover:to-white transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center gap-3 group">
                <span>Start Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN - SERVICE VISUALIZATION */}
          <div className="relative">
            {/* Service Visualization */}
            <div className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              
              {/* Animated Service Visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`relative w-64 h-64 rounded-full border-2 border-white/20 ${
                  isAnimating ? 'animate-pulse' : ''
                }`}>
                  {/* Rotating Elements */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, index) => (
                    <div
                      key={index}
                      className={`absolute top-1/2 left-1/2 w-4 h-4 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2 ${
                        isAnimating ? 'animate-spin' : ''
                      }`}
                      style={{
                        animationDuration: '20s',
                        animationDelay: `${index * 0.5}s`,
                        transform: `rotate(${deg}deg) translateX(120px) rotate(-${deg}deg)`,
                      }}
                    />
                  ))}
                  
                  {/* Center Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center">
                      <Icon className="w-16 h-16" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute top-8 left-8 p-4 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-xs text-white/60">Success Rate</div>
              </div>
              <div className="absolute top-8 right-8 p-4 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold">24h</div>
                <div className="text-xs text-white/60">Avg Delivery</div>
              </div>
              <div className="absolute bottom-8 left-8 p-4 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-bold">∞</div>
                <div className="text-xs text-white/60">Support</div>
              </div>
            </div>

            {/* Service Navigation Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {services.map((service, index) => (
                <button
                  key={index}
                  onClick={() => goToService(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentService
                      ? 'bg-white w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  } ${isAnimating ? 'pointer-events-none' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ==================== ALL SERVICES GRID ==================== */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            All Services
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <div
                  key={index}
                  onClick={() => goToService(index)}
                  className={`p-6 rounded-2xl border cursor-pointer transition-all group hover:scale-[1.02] ${
                    index === currentService
                      ? 'bg-gradient-to-br from-white/10 to-white/5 border-white/20'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  } ${isAnimating ? 'pointer-events-none' : ''}`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${service.color} bg-opacity-10`}>
                      <ServiceIcon className="w-6 h-6" />
                    </div>
                    <span className="text-lg font-semibold">{service.title}</span>
                  </div>
                  <p className="text-sm text-white/60 mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/40">{service.stats.projects}+ Projects</span>
                    <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== PROCESS SECTION ==================== */}
        <div className="bg-gradient-to-br from-white/5 to-white/10 rounded-3xl p-8 border border-white/10">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Process</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Search, title: "Discover", desc: "Research & Analysis" },
              { icon: Target, title: "Plan", desc: "Strategy & Roadmap" },
              { icon: Zap, title: "Execute", desc: "Development & Design" },
              { icon: Shield, title: "Deliver", desc: "Launch & Support" },
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <step.icon className="w-8 h-8" />
                </div>
                <div className="text-lg font-semibold mb-2">{step.title}</div>
                <div className="text-sm text-white/60">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== CTA SECTION ==================== */}
        <div className="text-center mt-20">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help achieve your business goals
          </p>
          <button className="px-12 py-4 bg-gradient-to-r from-white to-gray-300 text-black font-semibold rounded-full hover:from-gray-200 hover:to-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl hover:shadow-3xl text-lg">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;