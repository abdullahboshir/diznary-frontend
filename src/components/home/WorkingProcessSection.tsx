import { CirclePercent } from "lucide-react";
import { Lightbulb } from "lucide-react";
import { MessageCircleMore } from 'lucide-react';
import { Rocket } from 'lucide-react';

const WorkingProcessSection = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center py-10 bg-white">
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-20 mb-10 px-4">
        <h3 className="scroll-m-20 text-center text-3xl md:text-5xl font-extrabold tracking-tight text-balance my-5 md:my-10">
          Our Working Process
        </h3>

        <p className="w-[90%] md:w-[60%] lg:w-[40%] text-center md:text-left">
          From first idea to final delivery - our process is simple,
          collaborative, and client-focused.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-5 md:gap-0 mt-5 h-auto md:h-52 w-full px-4 justify-center items-center">
        <div className="flex flex-col justify-center items-center px-5 bg-white rounded-lg p-5 h-auto md:h-42 w-full max-w-xs md:w-66 border border-gray-500">
          <div className="w-16 h-16 rounded-full bg-black flex justify-center items-center">
            <CirclePercent size={32} className="text-chart-4" />
          </div>
          <h3 className="text-xl font-bold mt-4 text-center">Discovery & Briefing</h3>
        </div>

        <div className="flex flex-col justify-center items-center px-5 bg-white rounded-lg p-5 h-auto md:h-42 w-full max-w-xs md:w-66 mt-0 md:mt-5 border border-gray-500">
          <div className="w-16 h-16 rounded-full bg-black flex justify-center items-center">
            <Lightbulb size={32} className="text-chart-4" />
          </div>
          <h3 className="text-xl font-bold mt-4 text-center">Concept & Design</h3>
        </div>

        <div className="flex flex-col justify-center items-center px-5 bg-white rounded-lg p-5 h-auto md:h-42 w-full max-w-xs md:w-66 mt-0 md:-mt-5 border border-gray-500">
          <div className="w-16 h-16 rounded-full bg-black flex justify-center items-center">
            <MessageCircleMore size={32} className="text-chart-4" />
          </div>
          <h3 className="text-xl font-bold mt-4 text-center">Feedback & Revisions</h3>
        </div>

        <div className="flex flex-col justify-center items-center px-5 bg-white rounded-lg p-5 h-auto md:h-42 w-full max-w-xs md:w-66 border border-gray-500">
          <div className="w-16 h-16 rounded-full bg-black flex justify-center items-center">
            <Rocket size={32} className="text-chart-4" />
          </div>
          <h3 className="text-xl font-bold mt-4 text-center">Final Delivery</h3>
        </div>
      </div>
    </div>
  );
};

export default WorkingProcessSection;
