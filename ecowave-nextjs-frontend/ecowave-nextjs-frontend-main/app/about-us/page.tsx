import React from "react";
import {
  AboutHero,
  OurStory,
  MissionVision,
  GetInTouch,
} from "@/sections/AboutUs";
import { ContactForm } from "@/sections/contact";
import TeamMembersSection from "@/sections/Home/teamMembers/TeamMembersSection";
import { getTeamMembersCached } from "@/lib/api/services";
import Achievements from "@/sections/AboutUs/Achievements";

const AboutUsPage = async () => {
  const members = await getTeamMembersCached();
  return (
    <div className="w-full">
      {/* Hero Section with Reusable ServiceHero */}
      <div className="mt-20">
        <AboutHero />
      </div>

      {/* Our Story Section */}
      <OurStory />

      {/* Mission, Vision & Values */}
      <div className="bg-white">
        <MissionVision />
      </div>

      {/* Meet Our Team */}
      <div className="bg-white">
        <TeamMembersSection TeamMembers={members} />
      </div>

     

      {/* contact section */}
      <div className="bg-white">
        <Achievements />
         {/* Get In Touch */}
      <div className="bg-white">
        <GetInTouch />
      </div>
        <ContactForm />
      </div>
    </div>
  );
};

export default AboutUsPage;
