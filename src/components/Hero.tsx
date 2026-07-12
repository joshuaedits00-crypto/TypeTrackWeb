import React from "react";

interface HeroProps {
  onStartClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  return (
    <section className="flex flex-col items-center justify-center px-6 py-20 text-center select-none animate-fade-in">
      {/* Title */}
      <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-white md:text-5xl md:leading-[1.15]">
        How Fast Do You <span className="italic text-blue-400 font-semibold">Really</span> <br />
        Type?
      </h1>

      {/* Description */}
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-neutral-400 md:text-base">
        Measure your Words Per Minute (WPM), track accuracy down to the millisecond, and discover your unique typing patterns in a distraction-free environment.
      </p>

      {/* Start Test Button */}
      <button
        onClick={onStartClick}
        className="mt-8 flex items-center gap-2 rounded-full bg-[#a3c3ff] px-6 py-3 text-sm font-semibold text-neutral-950 shadow-md hover:bg-[#8eb2f7] hover:scale-105 active:scale-95 transition-all duration-200"
      >
        Start Test <span className="text-sm font-bold">↓</span>
      </button>
    </section>
  );
};
