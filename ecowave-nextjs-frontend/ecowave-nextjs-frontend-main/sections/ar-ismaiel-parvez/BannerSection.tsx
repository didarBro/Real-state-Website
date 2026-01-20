import { Download } from "lucide-react";
import Downloadbutton from "./Downloadbutton";
import Image from "next/image";

const BannerSection = () => {
  // Profile data stored in object
  const profileData = {
    name: "AR. Ismaiel Parvez",
    title: "Principal Architect & Founder",
    image: "https://res.cloudinary.com/delqvngkk/image/upload/v1768210720/Home_Interior_Design_Services_tk8zgp.jpg",
    description:
      "With a passion for creating spaces that inspire and endure, I blend innovative design with sustainable practices. My architectural philosophy centers on harmonizing form, function, and the human experience to craft buildings that tell compelling stories.",
    stats: [
      {
        value: "15+",
        label: "Years Experience",
      },
      {
        value: "20+",
        label: "Project Completed",
      },
    ],
    button: {
      text: "Download Portfolio",
      iconSize: 18,
      downloadUrl:
        "https://mag.wcoomd.org/uploads/2018/05/blank.pdf",
    },
  };

  // Handle download

  return (
    <section className=" md:py-16 flex flex-col md:flex-row items-center gap-12 bg-white">
      {/* Left Side: Image */}
      <div className="w-full md:w-2/5">
        <Image
          src={profileData.image}
          alt={profileData.name}
          width={520}
          height={520}
          className="rounded-[12px] lg:w-[520px] lg:h-[520px] object-cover shadow-sm"
        />
      </div>

      {/* Right Side: Content */}
      <div className="w-full  md:w-3/5 flex flex-col">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-[14px]">
          {profileData.name}
        </h1>

        <p className="text-[#3DB246] font-medium text-lg mb-[14px]">
          {profileData.title}
        </p>

        <p className="text-[#999999] font-medium text-[18px] leading-[150%] mb-8 max-w-xl">
          {profileData.description}
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-2 bg-[#EEEEEE] p-[10px] rounded-[12px] gap-[10px] mb-8">
          {profileData.stats.map((stat) => (
            <div
              key={stat.label}
              className="border border-gray-100 bg-white rounded-xl py-4 px-4 text-center shadow-sm"
            >
              <span className="block md:text-[40px] text-[28px] font-semibold text-[#141414]">
                {stat.value}
              </span>
              <span className="text-[#141414] text-[16px] md:text-[20px] font-medium ">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <Downloadbutton profileData={profileData} />
      </div>
    </section>
  );
};

export default BannerSection;
