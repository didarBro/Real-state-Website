"use client";

import { useCounter } from "@/hooks";

interface AnimatedCounterProps {
  numberString: string; // e.g., "14 Years", "237+", "11 K+", "12+"
  duration?: number;
  className?: string;
}

// Helper function to parse number from string
const parseNumber = (str: string): number => {
  // Extract numeric part and handle "K" for thousands
  const match = str.match(/(\d+(?:\.\d+)?)\s*K?/i);
  if (!match) return 0;

  const num = parseFloat(match[1]);
  const hasK = /K/i.test(str);

  return hasK ? num * 1000 : num;
};

// Helper function to format number back to original format
const formatNumber = (num: number, originalString: string): string => {
  // Check if original had "K"
  const hasK = /K/i.test(originalString);
  const hasPlus = originalString.includes("+");

  let formatted: string;

  if (hasK) {
    const kValue = Math.floor(num / 1000);
    formatted = kValue.toString() + " K";
  } else {
    formatted = Math.floor(num).toString();
  }

  if (hasPlus) {
    formatted += "+";
  }

  // Preserve text suffix (like "Years")
  const textMatch = originalString.match(/\s+([a-zA-Z]+)$/);
  if (textMatch) {
    formatted += " " + textMatch[1];
  }

  return formatted;
};

export const AnimatedCounter = ({
  numberString,
  duration = 2000,
  className = "",
}: AnimatedCounterProps) => {
  const targetNumber = parseNumber(numberString);
  const { count, elementRef } = useCounter(targetNumber, {
    duration,
    startOnView: true,
  });

  const displayValue = formatNumber(count, numberString);

  return (
    <div ref={elementRef} className={className}>
      {displayValue}
    </div>
  );
};
