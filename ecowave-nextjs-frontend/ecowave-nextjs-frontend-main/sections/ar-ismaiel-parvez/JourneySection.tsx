import { FaGraduationCap } from "react-icons/fa";

const JourneySection = () => {
const journeyData = {
  label: "The Journey",
  title: "From Vision to Reality",
  description: "Projects that shaped my architectural philosophy",
  timeline: [
    {
      year: "2013",
      title: "University of Asia Pacific – Bachelor of Architecture",
      achievements: [
        "Earned a Bachelor of Architecture from the University of Asia Pacific in 2013, completing all academic and studio requirements.",
        "This foundational degree established core design, construction, and spatial problem-solving capabilities for subsequent work in interior design and architectural projects.",
      ],
    },
    {
      year: "2013",
      title: "Institute of Architects Bangladesh – Candidate Membership",
      achievements: [
        "Admitted as a Candidate Member of the Institute of Architects Bangladesh in March 2013.",
        "Recognition by the national body of architecture underscores formal alignment with professional standards and commitment to ethical and disciplined architectural practice.",
      ],
    },
    {
      year: "2023",
      title: "Bangladesh Golf Academy – Golf Foundation Course",
      achievements: [
        "Completed a 7-week Golf Foundation Course at Bangladesh Golf Academy in Dhaka.",
        "The program emphasized discipline, focus, and physical coordination—skills that translate into professional rigor and precision in design practice.",
        "Certified in June 2023.",
      ],
    },
  ],
};

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-[#3DB246] font-semibold text-[16px] mb-4">
            {journeyData.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#000000] mb-4">
            {journeyData.title}
          </h2>
          <p className="text-[#999999] font-medium text-lg">
            {journeyData.description}
          </p>
        </div>

        {/* Outer Gray Box (Matches Image) */}
        <div className="bg-[#F3F4F6] rounded-[4px] p-[10px] md:p-[10px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[10px]">
            {journeyData.timeline.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-sm border border-transparent"
              >
                {/* Green Icon Circle */}
                <div className="w-14 h-14 bg-[#cbfdce33] border border-[#C5FFD2] p-4 rounded-full flex items-center justify-center mb-4">
                  <FaGraduationCap className="w-6 h-6 text-[#44AD48]" />
                </div>

                {/* Year Label */}
                <div className="text-[32px] font-semibold text-[#141414] mb-4">
                  {item.year}
                </div>

                {/* Card Title */}
                <h3 className="text-[20px] font-semibold text-[#141414] mb-4">
                  {item.title}
                </h3>

                {/* The Unordered List with Centered Items */}
                <ul className="list-disc list-inside space-y-3 text-center marker:text-gray-600 marker:font-semibold marker:text-[8px] ">
                  {item.achievements.map((achievement, idx) => (
                    <li
                      key={idx}
                      className="text-[#4C4C4C] text-[16px] font-normal leading-relaxed"
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
