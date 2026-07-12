import React from "react";

interface ResultsProps {
  wpm: number;
  accuracy: number;
}

interface TypistTypeDetails {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Results: React.FC<ResultsProps> = ({ wpm, accuracy }) => {
  // Get Typist Type based on WPM
  const getTypistType = (w: number): TypistTypeDetails => {
    if (w >= 80) {
      return {
        title: "Speed Demon",
        description: "You're a blur on the keys! Precision meets velocity in a perfect flow state.",
        icon: (
          <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
      };
    } else if (w >= 60) {
      return {
        title: "Keyboard Warrior",
        description: "Fast, reliable, and steady. You conquer paragraphs with ease.",
        icon: (
          <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        ),
      };
    } else if (w >= 40) {
      return {
        title: "Steady Typist",
        description: "Consistent and accurate. You maintain a comfortable, productive pace.",
        icon: (
          <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      };
    } else {
      return {
        title: "Casual Typer",
        description: "Focusing on correctness. With a bit of practice, speed will follow!",
        icon: (
          <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        ),
      };
    }
  };

  const { title, description, icon } = getTypistType(wpm);

  return (
    <section className="mx-auto max-w-4xl px-6 py-6 animate-slide-up">
      <div className="grid gap-6 md:grid-cols-5">
        
        {/* WPM & Accuracy Card */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-brand-border bg-brand-card p-8 md:col-span-3 text-center shadow-lg">
          <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
            Test Complete
          </span>
          <div className="mt-4 flex items-baseline justify-center">
            <span className="text-6xl font-extrabold text-white">{wpm}</span>
            <span className="ml-2 text-sm font-semibold text-neutral-400 uppercase">WPM</span>
          </div>
          <span className="mt-2 text-sm font-semibold text-blue-400">
            {accuracy}% Accuracy
          </span>
        </div>

        {/* Badge Card */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-accent p-8 md:col-span-2 text-center text-white shadow-xl shadow-brand-accent/10">
          {/* Badge Icon Circle */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0a0b0d] shadow-inner">
            {icon}
          </div>
          <h3 className="mt-4 text-lg font-bold tracking-tight text-white">
            {title}
          </h3>
          <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-blue-100">
            {description}
          </p>
        </div>

      </div>
    </section>
  );
};
