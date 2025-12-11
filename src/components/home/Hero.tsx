"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, MoveUpRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const services = [
  {
    id: 1,
    title: "Brand Identity",
    category: "Design",
    subServices: ["Logo Design", "Brand Guidelines", "Typography", "Color Palette", "Visual Strategy"],
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Graphics Design",
    category: "Creative",
    subServices: ["Business Cards", "Banners", "Flyers", "Social Media Posts", "Brochures", "Print Media"],
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2700&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Web Development",
    category: "Engineering",
    subServices: ["Frontend Dev", "Backend System", "MERN Stack", "API Integration", "Performance", "Security"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2700&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Digital Marketing",
    category: "Growth",
    subServices: ["SEO Optimization", "Facebook Ads", "Google Ads", "Content Strategy", "Page Setup", "Analytics"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2400&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "E-Commerce",
    category: "Solutions",
    subServices: ["Shopify Store", "WooCommerce", "Payment Gateway", "Product Management", "Conversion Rate"],
    image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=2700&auto=format&fit=crop"
  }
];

export function Hero() {
  const [activeService, setActiveService] = useState<typeof services[0] | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [currentSubIndex, setCurrentSubIndex] = useState(0);

  // Cycle sub-services
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovering && activeService) {
      interval = setInterval(() => {
        setCurrentSubIndex((prev) => (prev + 1) % (activeService.subServices?.length || 1));
      }, 1200); // Change every 1.2s for readability
    } else {
      setCurrentSubIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovering, activeService]);

  // Mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 50 } }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen bg-background text-foreground overflow-hidden flex flex-col justify-center"
    >

      {/* Background Mesh - Animated */}
      {/* Background Mesh - Animated */}
      <motion.div
        className={`absolute inset-0 bg-[linear-gradient(to_right,#80808050_1px,transparent_1px),linear-gradient(to_bottom,#80808050_1px,transparent_1px)] pointer-events-none transition-[opacity,background-size] duration-1000 ease-in-out ${isHovering ? 'opacity-90 bg-[size:100px_100px]' : 'opacity-60 bg-[size:60px_60px]'}`}
        style={{
          x: useTransform(springX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-100, 100]), // Increased range for better feel
          y: useTransform(springY, [0, typeof window !== 'undefined' ? window.innerHeight : 1080], [-100, 100]),
        }}
      />

      {/* Mouse Light / Star Effect */}
      <motion.div
        className="fixed top-0 left-0 w-[600px] h-[600px] pointer-events-none z-10"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          background: "radial-gradient(circle, rgba(116,16,255,0.06) 0%, rgba(116,16,255,0.02) 50%, transparent 70%)", // Reduced opacity significantly
          filter: "blur(60px)",
        }}
      />

      {/* HUGE BACKGROUND TEXT (Watermark) */}
      <AnimatePresence mode="wait">
        {isHovering && activeService && (
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden select-none"
          >
            <h1 className="text-[12vw] md:text-[10vw] lg:text-[9vw] font-bold uppercase leading-none text-foreground whitespace-nowrap text-center opacity-50 select-none">
              {activeService.title}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Image Cursor (Optional - Kept simple as cursor follower) */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%"
        }}
        className="fixed top-0 left-0 z-20 pointer-events-none hidden lg:block"
      >
        <AnimatePresence mode="wait">
          {isHovering && activeService && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 5 }}
              transition={{ duration: 0.3, type: "spring" }}
              className="relative w-[300px] h-[200px] rounded-xl overflow-hidden shadow-2xl border border-white/20"
            >
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-full object-cover"
              />
              {/* Clean overlay for category */}
              <div className="absolute bottom-0 left-0 w-full p-2 bg-black/50 text-white backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wider">{activeService.category}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Main Container */}
      <div className="container relative z-30 px-12 md:px-16 mx-auto flex flex-col justify-center py-20 lg:py-0 lg:h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">

          {/* LEFT: Intro Text */}
          <div className="lg:col-span-5 flex flex-col justify-center pointer-events-none order-1 lg:order-1 transition-opacity duration-500 opacity-100">
            {/* Dimmed when hovering list to focus attention */}
            <div className="pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground text-background mb-6 backdrop-blur-md shadow-sm border border-foreground/10">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-xs font-semibold uppercase tracking-wider">Available for projects</span>
                </div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.0] md:leading-[0.95] mb-6 text-foreground">
                  Building <br />
                  <span className="text-[#7410ff]">Digital</span> <br />
                  Reality.
                </h1>

                <p className="text-lg text-neutral-600 max-w-md leading-relaxed mb-8">
                  We are a full-service creative agency that partners with forward-thinking companies to build brands, websites, and digital experiences.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="rounded-full px-8 py-6 text-lg bg-foreground text-background hover:bg-neutral-800 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl w-full sm:w-auto">
                    Our Work <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button variant="outline" className="rounded-full px-8 py-6 text-lg border-neutral-300 hover:bg-neutral-100 text-foreground transition-all duration-300 hover:scale-105 w-full sm:w-auto">
                    Contact Us
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT: Interactive Service List */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-2 mt-8 lg:mt-0 lg:ml-8">
            <motion.div
              className="flex flex-col"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              {services.map((service, index) => {
                const isActive = isHovering && activeService?.id === service.id;

                return (
                  <motion.div
                    key={service.id}
                    variants={itemVariants}
                    onMouseEnter={() => setActiveService(service)}
                    className={`group relative flex items-center justify-between py-4 lg:py-4 md:py-6 border-b border-gray-200 cursor-pointer transition-all duration-300 opacity-100`} // Stronger dimming for non-active
                    whileHover={{
                      x: 20,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                  >
                    <div className="flex items-center gap-4 md:gap-10 lg:gap-8 pointer-events-none relative z-40 w-full">
                      <span className={`text-xs md:text-sm font-mono transition-colors duration-300 ${isActive ? 'text-[#7410ff]' : 'text-neutral-400'}`}>0{index + 1}</span>

                      {/* CYCLING TEXT ANIMATION CONTAINER */}
                      <div className="relative h-12 md:h-14 lg:h-16 overflow-hidden flex-1 flex items-center">
                        <AnimatePresence mode="wait">
                          {!isActive ? (
                            /* DEFAULT TITLE */
                            <motion.h2
                              key="title"
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -20, opacity: 0 }}
                              className="text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground"
                            >
                              {service.title}
                            </motion.h2>
                          ) : (
                            /* CYCLING SUB-SERVICES */
                            <motion.h2
                              key={service.subServices[currentSubIndex]} // Key changes -> Triggers animation
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -20, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#7410ff]"
                            >
                              {service.subServices[currentSubIndex]}
                            </motion.h2>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="relative overflow-hidden pl-2 md:pl-4 pointer-events-none">
                      <motion.div
                        className={`p-2 md:p-3 rounded-full transition-colors duration-300 ${isActive ? 'bg-[#7410ff] text-white' : 'bg-neutral-100 group-hover:bg-neutral-200'}`}
                        whileHover={{ rotate: 90, scale: 1.1 }}
                      >
                        <MoveUpRight className="w-5 h-5 md:w-6 md:h-6 lg:w-6 lg:h-6" />
                      </motion.div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
