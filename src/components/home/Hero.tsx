"use client";
import Header from "../layout/Header";
import { Button } from "../ui/button";
import heroImg from "../../../public/images/hero/hero-img.png";
import Image from "next/image";
import { useEffect, useState } from 'react';

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className={`w-full relative bg-[#F2F2F2] overflow-hidden flex flex-col justify-center ${isMounted ? 'mounted' : ''}`}>

      {/* ==================== Custom CSS for Animation ==================== */}
      <style jsx global>{`
        @keyframes fire-scroll {
          0% { background-position: 0% center; }
          100% { background-position: -250% center; }
        }

        @keyframes slideUpFromBottom {
          0% { opacity: 0; transform: translateY(100px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-on-load { opacity: 0; }

        .mounted .image-slide-up {
          animation: slideUpFromBottom 1s ease-out 0.8s forwards;
        }

        .mounted .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animated-fire-line {
          background: linear-gradient(
            90deg,
            #111111 0%, #7c3aed 10%, #a855f7 20%, #f59e0b 30%, #dc2626 40%, #7c3aed 50%, #dc2626 60%, #f59e0b 70%, #a855f7 80%, #7c3aed 90%, #111111 100%
          );
          background-size: 200% 100%;
          animation: fire-scroll 8s linear infinite;
        }

        .mounted .text-futuristic { animation-delay: 0.2s; }
        .mounted .text-new { animation-delay: 0.3s; }
        .mounted .text-digital { animation-delay: 0.4s; }
        .mounted .text-universe { animation-delay: 0.5s; }
        .mounted .text-bar { animation-delay: 0.6s; }
        .mounted .buttons-container { animation: fadeInUp 0.8s ease-out 0.7s forwards; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* ==================== BACKGROUND SHAPES ==================== */}

      {/* Shape 1: Animated Fire Line (Adjusted for mobile) */}
      <div className="absolute inset-0 w-full pointer-events-none z-10 mt-24 lg:mt-36 opacity-60 lg:opacity-100">
        <div
          className="w-full h-full bg-slate-900/10 lg:bg-black opacity-100 relative"
          style={{
            clipPath: "polygon(0% 49%, 45% 49%, 58% 36%, 100% 36%, 100% 38%, 58% 38%, 45% 51%, 0% 51%)"
          }}
        >
          <div className="animated-fire-line absolute inset-0"></div>
        </div>
      </div>

      {/* Shape 2: Bottom Left Shape */}
      <div
        className="absolute bottom-0 left-0 h-16 lg:h-20 w-3/4 lg:w-1/2 bg-black z-10 hidden sm:block"
        style={{ clipPath: "polygon(0 0, 75% 0, 100% 100%, 0% 100%)" }}
      >
        <div className="flex items-center gap-6 lg:gap-10 h-full px-6 lg:px-12 text-gray-400/80 text-sm lg:text-base">
          <div className="flex items-center gap-2 font-semibold">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-infinity"><path d="M12 12c.9-1.2 1.8-1.7 3-1.7a3 3 0 0 1 3 3c0 1.6-1.5 3.1-3.5 3.7c-.8.2-1.7.3-2.5.3-2.5 0-4.8-.9-6.6-2.6-.9-.9-1.7-2-2-4.1" /><path d="M12 12c-.9 1.2-1.8 1.7-3 1.7a3 3 0 0 1-3-3c0-1.6 1.5-3.1 3.5-3.7.8-.2 1.7-.3 2.5-.3 2.5 0 4.8.9 6.6 2.6.9.9 1.7 2 2 4.1" /></svg>
            <span>AetherCo</span>
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
            <span>PulseDev</span>
          </div>
        </div>
      </div>


      {/* ==================== MAIN CONTENT ==================== */}
      <div className="container relative z-20 flex flex-col lg:flex-row items-center justify-between gap-10 max-w-7xl mx-auto lg:pl-10 w-full pt-10 lg:pt-0">

        {/* Text Section */}
        <div className="flex flex-col space-y-4 lg:space-y-6 text-purple-700 w-full lg:w-1/2 text-left">
          {/* Futuristic Text */}
          <p className="text-sm font-bold tracking-widest text-purple-600 uppercase fade-in-up text-futuristic animate-on-load">
            Futuristic
          </p>

          <div className="space-y-1 lg:space-y-2">
            {/* NEW Text */}
            <h1 className="scroll-m-20 text-5xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-balance mt-4 lg:mt-0 uppercase leading-[0.9] fade-in-up text-new animate-on-load">
              NEW DIGITAL
            </h1>

            {/* UNIVERSE Text */}
            <h2 className="scroll-m-20 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance uppercase leading-[0.9] fade-in-up text-universe animate-on-load mt-5">
              UNIVERSE
            </h2>

            {/* Purple Bar */}
            <div className="w-28 h-5 lg:h-6 bg-[#7C3AED] mt-4 mr-auto lg:mx-0 fade-in-up text-bar animate-on-load"></div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 lg:mt-16 justify-start buttons-container animate-on-load">
            <Button
              variant={"secondary"}
              size={'lg'}
              className="px-8 bg-[#7C3AED] text-white font-bold rounded-full hover:bg-purple-700 border-none text-base lg:text-lg h-12 shadow-lg"
            >
              Get Started
            </Button>

            <Button
              variant={"outline"}
              size={'lg'}
              className="px-8 font-bold rounded-full border border-black bg-transparent text-black text-base lg:text-lg h-12 hover:bg-gray-100"
            >
              Consultation free
            </Button>
          </div>
        </div>


        {/* Image Section */}
        <div className="relative flex justify-center lg:justify-end items-end w-full lg:w-1/1">
          {/* Adjusted margins to align pointing finger with 'Services' in header */}
          <div className="relative w-full max-w-[400px] lg:max-w-[610px] h-auto mt-0 lg:-mt-[250px] lg:mr-0 image-slide-up animate-on-load">
            <Image
              src={heroImg}
              alt="Hero Image"
              width={1000}
              height={1000}
              priority
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
}