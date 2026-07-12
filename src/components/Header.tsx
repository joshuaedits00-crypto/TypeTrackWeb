import React, { useEffect, useState } from "react";

interface HeaderProps {
  onStartClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onStartClick }) => {
  const [activeSection, setActiveSection] = useState<"practice" | "progress">("practice");

  useEffect(() => {
    const handleScroll = () => {
      const practiceEl = document.getElementById("practice");
      const progressEl = document.getElementById("progress");

      if (!practiceEl || !progressEl) return;

      const scrollPos = window.scrollY + 200; // Offset for header/buffer
      const progressOffset = progressEl.offsetTop;

      if (scrollPos >= progressOffset) {
        setActiveSection("progress");
      } else {
        setActiveSection("practice");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-bg/85 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer text-lg font-bold tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          TypeTrack
        </div>

        {/* Navigation links */}
        <nav className="flex items-center gap-6">
          <button
            onClick={() => scrollToSection("practice")}
            className={`relative py-1 text-sm font-medium transition-colors ${
              activeSection === "practice" ? "text-white" : "text-neutral-400 hover:text-white"
            }`}
          >
            Practice
            {activeSection === "practice" && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-brand-accent animate-fade-in" />
            )}
          </button>
          <button
            onClick={() => scrollToSection("progress")}
            className={`relative py-1 text-sm font-medium transition-colors ${
              activeSection === "progress" ? "text-white" : "text-neutral-400 hover:text-white"
            }`}
          >
            Progress
            {activeSection === "progress" && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full bg-brand-accent animate-fade-in" />
            )}
          </button>
        </nav>

        {/* CTA Button */}
        <button
          onClick={onStartClick}
          className="rounded-full bg-brand-accent px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-brand-accent/20 hover:bg-brand-accent-hover hover:scale-105 active:scale-95 transition-all duration-200"
        >
          Start Test
        </button>
      </div>
    </header>
  );
};
