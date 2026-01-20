import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  description: string;
  alignment?: "left" | "center";
  textColor?: "black" | "white";
  button?: ReactNode;
  maxWidth?: string;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

const SectionHeading = ({
  title,
  description,
  alignment = "center",
  textColor = "black",
  button,
  maxWidth = "max-w-3xl",
  className = "",
  titleClassName = "",
  descriptionClassName = "",
}: SectionHeadingProps) => {
  const textColorClass = textColor === "white" ? "text-white" : "text-black";
  const descriptionColorClass =
    textColor === "white" ? "text-white/80" : "text-[#999999]";
  const alignmentClass = alignment === "left" ? "text-left" : "text-center";
  const containerClass =
    alignment === "left"
      ? "flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8"
      : "";

  // If className contains margin classes, don't apply default margins
  const hasMarginClasses =
    /mb-\d+|sm:mb-\d+|md:mb-\d+|lg:mb-\d+|xl:mb-\d+/.test(className);
  const defaultMargin = hasMarginClasses
    ? ""
    : "mb-8 sm:mb-12 md:mb-16 lg:mb-20";

  return (
    <div className={`${defaultMargin} ${className}`}>
      {button ? (
        // Layout with button (like AboutUsSection)
        <div className={containerClass}>
          {/* Left Side - Heading and Description */}
          <div className={`flex-1 ${maxWidth}`}>
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold ${textColorClass} mb-3 sm:mb-4 lg:mb-6 ${titleClassName}`}
            >
              {title}
            </h2>
            <p
              className={`${descriptionColorClass} text-xs sm:text-sm md:text-base leading-relaxed ${descriptionClassName}`}
            >
              {description}
            </p>
          </div>

          {/* Right Side - Button */}
          <div className="lg:shrink-0">{button}</div>
        </div>
      ) : (
        // Simple layout without button
        <div className={alignmentClass}>
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold ${textColorClass} mb-3 sm:mb-4 lg:mb-6 ${titleClassName}`}
          >
            {title}
          </h2>
          <p
            className={`${descriptionColorClass} text-xs sm:text-sm md:text-base leading-relaxed ${maxWidth} ${
              alignment === "center" ? "mx-auto" : ""
            } ${descriptionClassName}`}
          >
            {description}
          </p>
        </div>
      )}
    </div>
  );
};

export default SectionHeading;
