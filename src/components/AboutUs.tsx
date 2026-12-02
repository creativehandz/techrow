import "./Button.css";
import { Link } from "react-router-dom";
import Header from "./Header";
import HeroSection from "./HeroSection";
import TeamMember from "./TeamMember";
import VideoSliderAboutUs from "./VideoSliderAboutUs";
import ContactForm from "./ContactForm";
import Copyright from "./Copyright";

const AboutUs = () => {
  // About Us video data
  const aboutUsVideos = [
    {
      id: 1,
      src: "/media/videos/pages/what-we-bring.mp4",
      title: "Who We Are",
      titleColor: "#FFD058",
      subtitle: "Our Organization",
      description:
        "TechRow Fund is a nonprofit supporting community experiences and creative workforce development. We work with schools, community organizations, providers, and supporters to bring engaging experiences into existing neighborhood spaces. Our work is organized around two initiatives: Immersive Experiences and Maker Experiences.",
    },
    {
      id: 2,
      src: "/media/videos/pages/thechallagne.mp4",
      title: "The Challenge",
      titleColor: "#7ED321",
      subtitle: "Barriers to Participation",
      description:
        "The cost of booking providers restricts access to cultural, educational, and recreational experiences. At the same time, many residents have limited opportunities to develop the technical and production skills used in entertainment and creative industries. We address these needs through charitable support and targeted workforce training.",
    },
    {
      id: 3,
      src: "/media/videos/pages/thechallagne.mp4",
      title: "Why It Matters",
      titleColor: "#FFD058",
      subtitle: "Community and Economic Opportunity",
      description:
        "Accessible experiences encourage participation, learning, and connection. Provider engagements create opportunities for artists, educators, and performers. Practical training introduces participants to skills and career pathways in the industries behind these experiences.",
    },
    {
      id: 4,
      src: "/media/videos/pages/our-vision.mp4",
      title: "Our Vision",
      titleColor: "#7ED321",
      subtitle: "Experiences Within Reach",
      description:
        "We want more communities to benefit from accessible programming, active neighborhood spaces, and opportunities for creative participation and employment. Our work brings together community access, local talent, and workforce development.",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <Header />

      <HeroSection
        videoSrc="/media/videos/pages/harlem_s-legendary-cultural-history-v1.mp4"
        requireMux={true}
        title="Rooted in Harlem. <br />Focused on Community Access."
        subHeading="Born in <span style='color: #FFD058'>Harlem —</span> Steps From the Apollo."
        subtitle="Harlem has shaped generations of artists, performers, and cultural innovators. TechRow Fund was founded with a commitment to expanding access to experiences and creative opportunities in communities like the one where we began."
        showActionButtons={false}
        showBottomItems={false}
        overlayColor="bg-black/70"
      />

      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>

      {/* Mission Section */}
      <section className="team-section-bg responsive-padding">
        <div className="container mx-auto team-container-border">
          <div className="mx-auto team-container-border">
            <h2 className="team-heading mb-16">Meet our team</h2>

            {/* Team Members Grid */}
            <div className="space-y-16">
              {/* Travis Feldler - Text Left, Image Right */}
              <TeamMember
                imageSrc="/media/images/sections/travis.png"
                name="TRAVIS FELDLER"
                position="Founder"
                description="Travis Feldler is Founder and CEO of TechRow Fund, where he leads a national effort to transform underused public spaces into vibrant entertainment hubs powered by local creators, immersive technology, and community engagement. His work spans workforce development, and community-led innovation to build sustainable local entertainment economies."
                imageOnLeft={false}
                linkedinUrl="https://www.linkedin.com/in/travis-feldler-38636727/"
              />

              {/* Rudy Blanco - Image Left, Text Right */}
              <TeamMember
                imageSrc="/media/images/sections/rudy.png"
                name="RUDY BLANCO"
                position="Program Manager"
                description="Rudy Blanco is Program Manager at TechRow Fund, designing youth and adult programs at the intersection of education, entertainment, and digital culture to expand access to technology and creative careers."
                imageOnLeft={true}
                linkedinUrl="https://www.linkedin.com/in/rudyblanco"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>

      {/* Video Section */}
      <section>
        <VideoSliderAboutUs
          videos={aboutUsVideos}
          height="700px"
          requireMux={true}
        />
      </section>
      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>
      {/* Mission Section */}
      <section className="mission-section-bg footer-bg">
        <div className="container mx-auto ">
          <p className="our-promise">
            <span>•&nbsp;&nbsp;Our Mission</span>
          </p>
          <h2 className="mission-title">Mission</h2>

          <p className="mission-subtitle">
            To expand access to education, lifestyle, and entertainment
            experiences while training individuals in the skills needed to
            produce and deliver them.
          </p>

          <div className="mission-buttons mb-[70px]">
            <Link
              to="/donate"
              className="hero-action-button hero-donate-button"
            >
              Donate
            </Link>
            <Link
              to="/fund-partner-with-us"
              className="hero-action-button hero-partner-button"
            >
              Partner With Us
            </Link>
          </div>

          <ContactForm />
        </div>
      </section>

      <Copyright />
    </div>
  );
};

export default AboutUs;
