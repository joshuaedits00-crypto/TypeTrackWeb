import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-brand-border bg-brand-bg py-10 text-center select-none">
      <div className="mx-auto max-w-5xl px-6 flex flex-col items-center gap-3">
        {/* Brand Logo */}
        <div className="text-base font-bold tracking-tight text-white">
          TypeTrack
        </div>
        {/* Copyright */}
        <div className="text-xs text-neutral-500 font-medium">
          © 2024 TypeTrack. Precision in every stroke.
        </div>
      </div>
    </footer>
  );
};
