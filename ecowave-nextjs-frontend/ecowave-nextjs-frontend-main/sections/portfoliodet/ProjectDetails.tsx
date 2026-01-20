import React from "react";

export interface ProjectDetailsData {
  client: string;
  time: string;
  duration?: string;
  area: string;
  location: string;
}

interface ProjectDetailsProps {
  data: ProjectDetailsData;
  textColor?: string;
}

const ProjectDetails = ({
  data,
  textColor = "text-black",
}: ProjectDetailsProps) => {
  const detailItems = [
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.0003 13.3334C18.9458 13.3334 21.3337 10.9455 21.3337 8.00002C21.3337 5.0545 18.9458 2.66669 16.0003 2.66669C13.0548 2.66669 10.667 5.0545 10.667 8.00002C10.667 10.9455 13.0548 13.3334 16.0003 13.3334Z"
            fill="#98989A"
          />
          <path
            d="M26.6663 23.3333C26.6663 26.6466 26.6663 29.3333 15.9997 29.3333C5.33301 29.3333 5.33301 26.6466 5.33301 23.3333C5.33301 20.02 10.109 17.3333 15.9997 17.3333C21.8903 17.3333 26.6663 20.02 26.6663 23.3333Z"
            fill="#98989A"
          />
        </svg>
      ),
      label: "Client",
      value: data.client,
    },

    {
      icon: (
        <svg
          width="27"
          height="27"
          viewBox="0 0 27 27"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M14.3333 12.5067V5.33333H12.3333V13.3333L17.9907 18.9907L19.404 17.5773L14.3333 12.5067ZM13.3333 26.6667C5.96933 26.6667 0 20.6973 0 13.3333C0 5.96933 5.96933 0 13.3333 0C20.6973 0 26.6667 5.96933 26.6667 13.3333C26.6667 20.6973 20.6973 26.6667 13.3333 26.6667Z"
            fill="#98989A"
          />
        </svg>
      ),
      label: "Duration",
      value: data.duration || "N/A",
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 25.3333C4 26.0406 4.28095 26.7189 4.78105 27.219C5.28115 27.719 5.95942 28 6.66667 28H25.3333C26.0406 28 26.7189 27.719 27.219 27.219C27.719 26.7189 28 26.0406 28 25.3333V6.66667C28 5.95942 27.719 5.28115 27.219 4.78105C26.7189 4.28095 26.0406 4 25.3333 4H6.66667C5.95942 4 5.28115 4.28095 4.78105 4.78105C4.28095 5.28115 4 5.95942 4 6.66667V25.3333ZM16 8H24V16H21.3333V10.6667H16V8ZM8 16H10.6667V21.3333H16V24H8V16Z"
            fill="#98989A"
          />
        </svg>
      ),
      label: "Area",
      value: data.area,
    },
    {
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.0003 15.3334C15.1163 15.3334 14.2684 14.9822 13.6433 14.357C13.0182 13.7319 12.667 12.8841 12.667 12C12.667 11.116 13.0182 10.2681 13.6433 9.643C14.2684 9.01788 15.1163 8.66669 16.0003 8.66669C16.8844 8.66669 17.7322 9.01788 18.3573 9.643C18.9825 10.2681 19.3337 11.116 19.3337 12C19.3337 12.4378 19.2474 12.8712 19.0799 13.2756C18.9124 13.68 18.6669 14.0475 18.3573 14.357C18.0478 14.6666 17.6804 14.9121 17.2759 15.0796C16.8715 15.2471 16.4381 15.3334 16.0003 15.3334ZM16.0003 2.66669C13.525 2.66669 11.151 3.65002 9.40066 5.40036C7.65032 7.1507 6.66699 9.52467 6.66699 12C6.66699 19 16.0003 29.3334 16.0003 29.3334C16.0003 29.3334 25.3337 19 25.3337 12C25.3337 9.52467 24.3503 7.1507 22.6 5.40036C20.8496 3.65002 18.4757 2.66669 16.0003 2.66669Z"
            fill="#98989A"
          />
        </svg>
      ),
      label: "Location",
      value: data.location,
    },
  ];

  return (
    <section className="bg-[#EEEEEE] w-full flex items-center opacity-100 py-1 sm:py-2 md:py-3 lg:py-3">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4  container  mx-auto sm:gap-6 md:gap-8 px-4 md:px-10">
          {detailItems.map((item, index) => (
            <div
              key={index}
              className="bg-[#FFFFFF] flex flex-col items-center justify-center border-2 border-gray-200 text-center p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg transition-all duration-300 hover:shadow-lg min-h-[160px] sm:min-h-[180px] md:min-h-[200px] lg:min-h-[220px]"
            >
              {/* Icon and Label on same line */}
              <div className="flex items-center  mb-3 gap-2 sm:mb-4 justify-center">
                <div className="text-gray-400 w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 flex items-center justify-center border border-[#EEEEEE] rounded-full p-2">
                  {item.icon}
                </div>
                <p className="text-gray-500 text-sm sm:text-base md:text-lg font-medium uppercase tracking-wide flex items-center">
                  {item.label}
                </p>
              </div>

              {/* Value */}
              <h3
                className={`${textColor} text-lg sm:text-xl md:text-2xl lg:text-2xl font-semibold`}
              >
                {item.value}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
