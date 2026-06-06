import React from "react";
import { motion } from "framer-motion";

interface OptionButtonProps {
  emoji: string;
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
}

export const OptionButton: React.FC<OptionButtonProps> = ({
  emoji,
  label,
  description,
  selected,
  onClick,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.025, translateY: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`relative flex w-full flex-col items-start rounded-2xl border p-5 text-left transition-all duration-300 ${
        selected
          ? "border-accent-indigo bg-accent-indigo/10 shadow-lg shadow-accent-indigo/10 ring-1 ring-accent-indigo"
          : "border-border bg-background-card hover:border-slate-500 hover:bg-slate-800/60 hover:shadow-md hover:shadow-slate-900/50"
      }`}
    >
      <div className="flex w-full items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-2xl shadow-inner group-hover:bg-slate-700">
          {emoji}
        </span>
        <div className="flex flex-col">
          <span className="font-semibold text-text-primary text-base sm:text-lg">
            {label}
          </span>
          {description && (
            <span className="mt-1 text-xs sm:text-sm text-text-secondary leading-normal">
              {description}
            </span>
          )}
        </div>
      </div>
      
      {/* Decorative selected indicator badge */}
      {selected && (
        <span className="absolute right-4 top-4 flex h-2 w-2 rounded-full bg-accent-indigo" />
      )}
    </motion.button>
  );
};
