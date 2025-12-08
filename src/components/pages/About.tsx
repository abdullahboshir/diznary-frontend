"use client";

import { useState, useEffect } from 'react';
import { 
  Target, 
  Palette, 
  Code, 
  BarChart3, 
  Users, 
  Trophy,
  CheckCircle,
  Award,
  Clock,
  Heart,
  Globe,
  TrendingUp,
  Shield,
  Sparkles,
  Zap,
  Eye,
  PenTool,
  Smartphone,
  Layers,
  MessageSquare
} from 'lucide-react';

const About = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    years: 0,
    awards: 0
  });

  useEffect(() => {
    const targetCounters = {
      projects: 250,
      clients: 85,
      years: 8,
      awards: 12
    };

    const duration = 2000;
    const interval = 50;
    const steps = duration / interval;
    
    const incrementCounters = () => {
      setCounters(prev => ({
        projects: Math.min(prev.projects + Math.ceil(targetCounters.projects / steps), targetCounters.projects),
        clients: Math.min(prev.clients + Math.ceil(targetCounters.clients / steps), targetCounters.clients),
        years: Math.min(prev.years + Math.ceil(targetCounters.years / steps), targetCounters.years),
        awards: Math.min(prev.awards + Math.ceil(targetCounters.awards / steps), targetCounters.awards)
      }));
    };

    const timer = setInterval(incrementCounters, interval);
    
    setTimeout(() => {
      clearInterval(timer);
      setCounters(targetCounters);
    }, duration);

    return () => clearInterval(timer);
  }, []);

  const services = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Digital Marketing",
      description: "Strategic marketing campaigns that drive growth, engagement, and measurable ROI across all digital channels.",
      features: ["SEO Optimization", "Social Media Marketing", "Content Strategy", "PPC Campaigns", "Email Marketing", "Analytics & Reporting"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "Brand Identity",
      description: "Crafting unique brand identities that resonate with your audience and stand the test of time.",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Typography", "Color Psychology", "Brand Strategy"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Code className="w-10 h-10" />,
      title: "Web Development",
      description: "Modern, responsive websites and web applications built with cutting-edge technologies.",
      features: ["Responsive Design", "E-commerce Solutions", "Web Applications", "CMS Development", "API Integration", "Performance Optimization"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <BarChart3 className="w-10 h-10" />,
      title: "Graphics & UI/UX",
      description: "Beautiful, intuitive designs that enhance user experience and drive conversions.",
      features: ["UI/UX Design", "Product Design", "Motion Graphics", "Illustration", "Prototyping", "User Testing"],
      color: "from-orange-500 to-red-500"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion Driven",
      description: "We pour our heart into every project, delivering work we're proud of.",
      color: "text-red-500"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Attention to Detail",
      description: "Perfection lies in the details, and we obsess over every pixel.",
      color: "text-blue-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "Constantly pushing boundaries with cutting-edge solutions.",
      color: "text-yellow-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Reliability",
      description: "Consistent delivery of exceptional work, every single time.",
      color: "text-green-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "Your success is our success - we're partners in your journey.",
      color: "text-purple-500"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Excellence",
      description: "Setting industry standards with award-winning quality.",
      color: "text-pink-500"
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "We dive deep to understand your business, goals, and audience.",
      icon: <MessageSquare className="w-6 h-6" />
    },
    {
      number: "02",
      title: "Design & Development",
      description: "Crafting stunning visuals and robust technical solutions.",
      icon: <PenTool className="w-6 h-6" />
    },
    {
      number: "03",
      title: "Implementation",
      description: "Bringing designs to life with precision and attention to detail.",
      icon: <Smartphone className="w-6 h-6" />
    },
    {
      number: "04",
      title: "Launch & Optimize",
      description: "Continuous improvement based on data and user feedback.",
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-black"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Since 2016</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                Crafting Digital
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Masterpieces
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
              We transform ideas into exceptional digital experiences. Our passion for innovation 
              and commitment to excellence drives us to deliver solutions that not only meet 
              expectations but exceed them.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                Our Services
              </button>
              <button className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                {counters.projects}+
              </div>
              <div className="text-gray-400">Projects Delivered</div>
            </div>
            
            <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                {counters.clients}+
              </div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            
            <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                {counters.years}+
              </div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            
            <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                {counters.awards}+
              </div>
              <div className="text-gray-400">Industry Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <Layers className="w-4 h-4" />
              <span className="text-sm font-medium">What We Do</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Core Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We offer comprehensive digital solutions designed to elevate your brand 
              and drive meaningful results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-500 hover:scale-[1.02]"
              >
                {/* Background glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`}></div>
                
                {/* Service icon */}
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} mb-6`}>
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Hover arrow */}
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center">
                    <span className="text-white">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Our Approach</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Design Process</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A systematic approach that ensures every project is executed with precision 
              and delivers maximum impact.
            </p>
          </div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="text-center">
                    {/* Step number with glow */}
                    <div className="relative inline-flex items-center justify-center mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-lg opacity-30"></div>
                      <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-gray-900 to-black border-2 border-white/10 flex items-center justify-center">
                        <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">Our Philosophy</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Core <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The principles that guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="group p-6 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-white/5 ${value.color}`}>
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center p-8 lg:p-12 bg-gradient-to-br from-purple-900/30 via-black to-pink-900/30 rounded-3xl border border-white/10 backdrop-blur-sm">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Ready to Transform?</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Let's Create Something
              <span className="block bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                Extraordinary Together
              </span>
            </h2>
            
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Your vision, our expertise. Let's build a digital presence that not only 
              looks stunning but delivers real business results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                Start Your Project
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <footer className="py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="text-sm text-gray-400">
                Award-winning digital agency since 2016
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Digital Frontier. All rights reserved. 
              Transforming businesses through innovative digital solutions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;