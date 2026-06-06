import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-background py-8 text-center text-xs text-text-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2">
          © {new Date().getFullYear()} BharatExplore. Designed with ❤️ for travelers.
        </p>
        <p className="mx-auto max-w-md text-[11px] leading-relaxed text-slate-500">
          Disclaimer: This system is built for educational purposes using simulated matching rules and generative AI. 
          Travel schedules, local guidelines, and safety warnings should always be verified locally before executing plans.
        </p>
      </div>
    </footer>
  );
};
