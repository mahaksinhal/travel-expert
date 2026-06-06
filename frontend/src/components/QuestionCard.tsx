import React from "react";
import { motion } from "framer-motion";
import type { QuestionStep, OptionItem } from "../types";
import { OptionButton } from "./OptionButton";

interface QuestionCardProps {
  step: QuestionStep;
  selectedValue: string | string[];
  onChange: (value: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  step,
  selectedValue,
  onChange,
}) => {
  const isSelected = (value: string) => {
    if (Array.isArray(selectedValue)) {
      return selectedValue.includes(value);
    }
    return selectedValue === value;
  };

  const handleOptionClick = (value: string) => {
    onChange(value);
  };

  // Select layout structure based on number of options and text length
  const gridCols = step.options.length > 4 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2";

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="w-full"
    >
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
          {step.question}
        </h2>
        <p className="mt-2 text-sm sm:text-base text-text-secondary">
          {step.subtitle}
        </p>
      </div>

      <div className={`grid gap-4 ${gridCols} max-w-5xl mx-auto px-2`}>
        {step.options.map((option: OptionItem) => (
          <OptionButton
            key={option.value}
            emoji={option.emoji}
            label={option.label}
            description={option.description}
            selected={isSelected(option.value)}
            onClick={() => handleOptionClick(option.value)}
          />
        ))}
      </div>
    </motion.div>
  );
};
