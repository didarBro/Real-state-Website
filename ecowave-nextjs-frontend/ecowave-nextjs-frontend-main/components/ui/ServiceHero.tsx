import React from "react";
import Button from "@/components/ui/Button";

interface ServiceHeroProps {
  title: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
  height?: {
    mobile?: string;
    tablet?: string;
    desktop?: string;
  };
  textAlign?: "left" | "center";
  className?: string;
}

const ServiceHero = ({
  title,
  description,
  buttonText = "Start a Project",
  buttonHref = "/contact",
  backgroundImage,
  overlayOpacity = 20,
  height = {
    mobile: "400px",
    tablet: "650px",
    desktop: "700px",
  },
  textAlign = "left",
  className = "",
}: ServiceHeroProps) => {
  const textAlignClass = textAlign === "center" ? "text-center" : "text-left";
  const contentAlignClass = textAlign === "center" ? "items-center justify-center" : "items-center";
  const titleColorClass = backgroundImage ? "text-white" : "text-black";
  const descriptionColorClass = backgroundImage ? "text-white/90" : "text-gray-700";

  const dynamicHeightStyle = backgroundImage
    ? ({
        "--h-mobile": height.mobile,
        "--h-tablet": height.tablet,
        "--h-desktop": height.desktop,
      } as React.CSSProperties)
    : {};

  const heightClasses = backgroundImage
    ? "h-[var(--h-mobile)] md:h-[var(--h-tablet)] lg:h-[var(--h-desktop)]"
    : "h-auto";

  return (
    <div
      className={`relative w-full overflow-hidden ${heightClasses} ${className}`}
      style={dynamicHeightStyle}
    >
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${backgroundImage}')`,
          }}
        >
          <div
            className="absolute inset-0 bg-black"
            style={{ opacity: overlayOpacity / 100 }}
          ></div>
        </div>
      )}

      <div
        className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 ${
          backgroundImage ? "h-full flex" : ""
        } ${contentAlignClass}`}
      >
        <div className={textAlign === "center" ? "w-full" : ""}>
          <h1
            className={`${titleColorClass} mt-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-5 md:mb-8 leading-tight ${textAlignClass}`}
          >
            {title}
          </h1>

          {description && (
            <p
              className={`${descriptionColorClass} text-base sm:text-lg md:text-xl leading-relaxed mb-4 md:mb-6 ${
                textAlign === "center" ? "mx-auto" : ""
              } max-w-xl ${textAlignClass}`}
            >
              {description}
            </p>
          )}

          {buttonText && (
            <div className={textAlignClass}>
              <Button variant="primary" size="lg" href={buttonHref || "#"}>
                {buttonText}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceHero;