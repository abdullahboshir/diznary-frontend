"use client";

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ZoomOut, ZoomIn } from 'lucide-react';

const Frontier = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const imageCache = useRef<HTMLImageElement[]>([]);

  const demoImages = [
    "https://static.vecteezy.com/system/resources/thumbnails/070/208/301/small/bright-and-modern-office-ambience-with-natural-sunlight-photo.jpg",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&auto=format&fit=crop",
  ];

  // Preload all images
  useEffect(() => {
    demoImages.forEach((src) => {
      const img = new Image();
      img.src = src;
      imageCache.current.push(img);
    });
  }, []);

  const nextImage = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newIndex = (currentImageIndex + 1) % demoImages.length;
    setNextImageIndex(newIndex);
    
    setTimeout(() => {
      setCurrentImageIndex(newIndex);
      setNextImageIndex((newIndex + 1) % demoImages.length);
      setIsAnimating(false);
    }, 1000); // Reduced from 1200ms
  };

  const prevImage = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newIndex = currentImageIndex === 0 ? demoImages.length - 1 : currentImageIndex - 1;
    setNextImageIndex(newIndex);
    
    setTimeout(() => {
      setCurrentImageIndex(newIndex);
      setNextImageIndex(newIndex === 0 ? demoImages.length - 1 : newIndex - 1);
      setIsAnimating(false);
    }, 1000); // Reduced from 1200ms
  };

  const goToImage = (index: number) => {
    if (isAnimating || index === currentImageIndex) return;
    
    setIsAnimating(true);
    setNextImageIndex(index);
    
    setTimeout(() => {
      setCurrentImageIndex(index);
      setNextImageIndex((index + 1) % demoImages.length);
      setIsAnimating(false);
    }, 1000); // Reduced from 1200ms
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && !isAnimating) {
      autoPlayIntervalRef.current = setInterval(() => {
        nextImage();
      }, 4000);
    } else if (autoPlayIntervalRef.current) {
      clearInterval(autoPlayIntervalRef.current);
    }

    return () => {
      if (autoPlayIntervalRef.current) {
        clearInterval(autoPlayIntervalRef.current);
      }
    };
  }, [isAutoPlaying, isAnimating]);

  // OPTIMIZED CSS - Same visual effect, but optimized
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      /* GPU-ACCELERATED VERSION OF YOUR ANIMATIONS */
      @keyframes bgZoomIntoDisplay {
        0% {
          opacity: 0.4;
          transform: scale(1.8) translateY(20px);
          clip-path: circle(100% at 50% 50%);
          filter: blur(5px);
        }
        100% {
          opacity: 1;
          transform: scale(1) translateY(0);
          clip-path: circle(0% at 50% 50%);
          filter: blur(0);
        }
      }
      
      @keyframes displayFadeOut {
        0% {
          opacity: 1;
          transform: scale(1);
          filter: blur(0);
        }
        100% {
          opacity: 0;
          transform: scale(0.9);
          filter: blur(5px);
        }
      }
      
      /* GPU ACCELERATION FOR SMOOTH ANIMATIONS */
      .gpu-layer {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
      }
      
      .bg-zoom-into-display {
        animation: bgZoomIntoDisplay 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
        will-change: transform, opacity, filter, clip-path;
      }
      
      .display-fade-out {
        animation: displayFadeOut 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
        will-change: transform, opacity, filter;
      }
      
      /* Optimize hover animations */
      .smooth-scale {
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      /* Performance optimization for static elements */
      .static-layer {
        transform: translateZ(0);
        backface-visibility: hidden;
      }
      
      /* Remove expensive properties when not animating */
      .no-animation {
        will-change: auto;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12 max-w-7xl mx-auto w-full text-white px-10 overflow-hidden -mt-1">
      
      {/* ==================== OPTIMIZED BACKGROUND LAYERS ==================== */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {/* Background Images Container */}
        <div className="relative w-full h-full gpu-layer">
          {/* Next Image Layer - Optimized */}
          <div
            className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat static-layer ${
              isAnimating 
                ? 'bg-zoom-into-display z-30' 
                : 'opacity-0 z-10 no-animation'
            }`}
            style={{
              backgroundImage: `url(${demoImages[nextImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          
          {/* Current Image Layer - Optimized */}
          <div
            className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat static-layer ${
              isAnimating 
                ? 'display-fade-out z-20' 
                : 'opacity-30 z-20 no-animation'
            }`}
            style={{
              backgroundImage: `url(${demoImages[currentImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          
          {/* Static Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900/20 to-black z-10 static-layer"></div>
        </div>
        
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black z-40 static-layer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/70 z-40 static-layer" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 z-40 static-layer" />
        
        {/* Animated grid overlay */}
        <div className="absolute inset-0 z-30 opacity-5 static-layer">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, white 1px, transparent 1px),
                linear-gradient(to bottom, white 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />
        </div>
      </div>



      {/* ==================== MAIN CONTENT ==================== */}
      <div className="relative z-50 flex gap-20 items-center text-white w-full py-20">
        
        {/* CURRENT DISPLAY IMAGE AREA */}
        <aside className="w-[50%] relative">
          <div className="relative">
            {/* Display image container with animated border */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/30 group">
              {/* Animated border effect - Optimized */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-2xl opacity-0 group-hover:opacity-50 blur transition-opacity duration-300"></div>
              
              {/* Current Display Image */}
              <div className="relative aspect-video overflow-hidden bg-black/50">
                <img
                  src={demoImages[currentImageIndex]}
                  alt="Currently Displayed"
                  loading="eager"
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isAnimating 
                      ? 'opacity-70 blur-sm scale-105' 
                      : 'group-hover:scale-105 smooth-scale'
                  }`}
                />
                
         
              </div>
            </div>
            
            {/* Next Background Image Preview */}
            <div className="absolute -bottom-6 -right-6 z-10">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-50 animate-pulse"></div>
                
                {/* Next image preview */}
                <div className="relative w-32 h-20 rounded-lg overflow-hidden border-2 border-white/40 shadow-xl">
                  <img
                    src={demoImages[nextImageIndex]}
                    alt="Next Background"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-2 left-3">
                    <div className="flex items-center gap-1 w-full">
                      <div className="w-full h-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <div className="text-xs text-white font-semibold">Next</div>
                      <div className="text-xs text-white/70">#{nextImageIndex + 1}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Background Images Queue */}
          <div className="mt-16 p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-white">Background Images</h3>
                <p className="text-sm text-white/60 mt-1">Click any to bring to display</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Displayed</span>
                <div className="w-2 h-2 bg-purple-500 rounded-full ml-3"></div>
                <span>Next</span>
              </div>
            </div>
            
            <div className="grid grid-cols-5 gap-4">
              {demoImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  disabled={isAnimating}
                  className={`relative rounded-xl overflow-hidden transition-all duration-300 group focus:outline-none ${
                    index === currentImageIndex
                      ? 'ring-1 ring-green-500 ring-offset-2 ring-offset-black/80 scale-105 shadow-lg'
                      : index === nextImageIndex
                      ? 'ring-1 ring-purple-500 ring-offset-2 ring-offset-black/80 shadow-md'
                      : 'opacity-60 hover:opacity-100 hover:scale-105'
                  } ${isAnimating ? 'pointer-events-none' : ''}`}
                >
                  <img
                    src={img}
                    alt={`Image ${index + 1}`}
                    loading="lazy"
                    className="w-full h-16 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Status overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-center">
                      {/* <div className="text-sm font-bold text-white">#{index + 1}</div>
                      {index === currentImageIndex && (
                        <div className="text-xs text-green-300 font-medium">Displayed</div>
                      )}
                      {index === nextImageIndex && (
                        <div className="text-xs text-purple-300 font-medium">Next</div>
                      )} */}
                    </div>
                  </div>
                  
                  {/* Click indicator */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomOut className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* TEXT CONTENT */}
        <aside className="text-white w-[50%]">
          <p className="text-sm mb-4 text-white/70 tracking-widest uppercase">ABOUT US</p>
          
          <h1 className="text-6xl font-bold leading-tight tracking-tighter">
            <span className="block bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
              THE DIGITAL
            </span>
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              FRONTIER
            </span>
          </h1>
          
          <p className="text-lg mt-4 text-white/90 font-light">
            We Build Brands for the Digital World
          </p>

          {/* Animated progress bar */}
          <div className="relative w-44 h-3 mt-4 rounded-full overflow-hidden bg-white/10">
            <div 
              className={`absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-1000 ${
                isAnimating ? 'w-full' : 'w-0'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
          </div>
      
          <p className="text-sm mt-8 w-[90%] mb-3 text-white/80 leading-relaxed font-light">
            Diznary is a full-service digital agency specializing in Branding, UI/UX Design, Web Development, and Digital Marketing. We create meaningful digital experiences that help businesses grow, engage, and succeed online.
          </p>
          
          {/* Secondary progress bar */}
              <div className="relative w-28 h-2 mt-3 rounded-full overflow-hidden bg-white/10">
            <div 
              className={`absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-1000 ${
                isAnimating ? 'w-full' : 'w-0'
              }`}
              style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
          </div>
          
          {/* Stats with animations */}
          <div className="flex gap-8 my-8">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">250+</div>
              <div className="text-sm text-white/60">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">50+</div>
              <div className="text-sm text-white/60">Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">5+</div>
              <div className="text-sm text-white/60">Years</div>
            </div>
          </div>
          
          {/* CTA Button */}
          <button className="px-10 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl border-0">
            Explore Our Portfolio →
          </button>
        </aside>
      </div>
    </div>
  );
};

export default Frontier;