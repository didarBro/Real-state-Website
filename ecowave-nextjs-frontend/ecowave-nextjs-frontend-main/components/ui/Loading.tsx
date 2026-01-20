import React from "react";

export type LoadingVariant = "spinner" | "skeleton" | "dots" | "pulse";
export type LoadingSize = "sm" | "md" | "lg";
export type LoadingType = "inline" | "fullpage" | "container";

interface LoadingProps {
  variant?: LoadingVariant;
  size?: LoadingSize;
  type?: LoadingType;
  text?: string;
  className?: string;
  minHeight?: string;
}

const Loading: React.FC<LoadingProps> = ({
  variant = "spinner",
  size = "md",
  type = "inline",
  text,
  className = "",
  minHeight = "400px",
}) => {
  // Responsive size configurations (mobile-first approach)
  const sizeConfig = {
    sm: {
      spinner: "w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6",
      text: "text-xs sm:text-sm md:text-base",
      container: "min-h-[150px] sm:min-h-[200px] md:min-h-[250px]",
      dots: "w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5",
    },
    md: {
      spinner: "w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10",
      text: "text-sm sm:text-base md:text-lg",
      container: "min-h-[250px] sm:min-h-[350px] md:min-h-[400px]",
      dots: "w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4",
    },
    lg: {
      spinner: "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14",
      text: "text-base sm:text-lg md:text-xl lg:text-2xl",
      container:
        "min-h-[300px] sm:min-h-[450px] md:min-h-[550px] lg:min-h-[600px]",
      dots: "w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5",
    },
  };

  const currentSize = sizeConfig[size];

  // Spinner Component (Responsive)
  const SpinnerLoader = () => (
    <div className="relative">
      <div
        className={`${currentSize.spinner} border-2 sm:border-3 md:border-4 border-gray-200 border-t-[#22c55e] rounded-full animate-spin`}
      />
    </div>
  );

  // Dots Loader Component (Responsive)
  const DotsLoader = () => (
    <div className="flex items-center gap-1.5 sm:gap-2 md:gap-2.5">
      <div
        className={`${currentSize.dots} bg-[#22c55e] rounded-full animate-bounce`}
        style={{ animationDelay: "0s" }}
      />
      <div
        className={`${currentSize.dots} bg-[#22c55e] rounded-full animate-bounce`}
        style={{ animationDelay: "0.2s" }}
      />
      <div
        className={`${currentSize.dots} bg-[#22c55e] rounded-full animate-bounce`}
        style={{ animationDelay: "0.4s" }}
      />
    </div>
  );

  // Pulse Loader Component
  const PulseLoader = () => (
    <div className="flex items-center justify-center">
      <div
        className={`${currentSize.spinner} bg-[#22c55e] rounded-full animate-pulse`}
      />
    </div>
  );

  // Skeleton Loader Component (Responsive)
  const SkeletonLoader = () => (
    <div className="w-full space-y-3 sm:space-y-4 md:space-y-5 px-2 sm:px-4">
      <div className="h-3 sm:h-4 md:h-5 bg-gray-200 rounded animate-pulse w-3/4 sm:w-4/5" />
      <div className="h-3 sm:h-4 md:h-5 bg-gray-200 rounded animate-pulse w-1/2 sm:w-3/5" />
      <div className="h-3 sm:h-4 md:h-5 bg-gray-200 rounded animate-pulse w-5/6 sm:w-4/5" />
    </div>
  );

  // Render loader based on variant
  const renderLoader = () => {
    switch (variant) {
      case "spinner":
        return <SpinnerLoader />;
      case "dots":
        return <DotsLoader />;
      case "pulse":
        return <PulseLoader />;
      case "skeleton":
        return <SkeletonLoader />;
      default:
        return <SpinnerLoader />;
    }
  };

  // Container wrapper based on type (Responsive)
  const containerClass =
    type === "fullpage"
      ? "fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center px-4 sm:px-6 md:px-8"
      : type === "container"
      ? `w-full flex items-center justify-center px-4 sm:px-6 md:px-8`
      : "flex items-center justify-center px-2 sm:px-4";

  // Dynamic styles for container type with minHeight
  const containerStyle: React.CSSProperties =
    type === "container" && minHeight ? { minHeight } : {};

  return (
    <div className={`${containerClass} ${className}`} style={containerStyle}>
      <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-5 w-full max-w-md">
        {renderLoader()}
        {text && (
          <p
            className={`${currentSize.text} text-gray-500 font-medium animate-pulse text-center px-2 sm:px-4`}
          >
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default Loading;
