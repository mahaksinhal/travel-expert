import React from "react";
import { Compass, Sparkles } from "lucide-react";

interface HeaderProps {
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-width-[1200px] h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={onReset}
          className="flex items-center gap-2.5 transition-transform hover:scale-105"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-saffron via-accent-indigo to-accent-emerald text-white shadow-lg">
            <Compass className="h-5 w-5 animate-pulse-slow" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Bharat<span className="text-accent-saffron">Explore</span>
            </span>
            <span className="text-[10px] uppercase tracking-wider text-text-secondary">
              AI Travel Expert
            </span>
          </div>
        </button>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full border border-border bg-slate-800/40 px-3.5 py-1.5 text-xs text-text-secondary sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-accent-saffron" />
            <span>Powered by Gemini 1.5 Flash</span>
          </div>
        </div>
      </div>
    </header>
  );
};
