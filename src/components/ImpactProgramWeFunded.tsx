import "./Button.css";
import { Link } from "react-router-dom";
import Header from "./Header";
import HeroSection from "./HeroSection";
import VideoSlider from "./VideoSlider2";
import ContactForm from "./ContactForm";
import Copyright from "./Copyright";

const ImpactProgramWeFunded = () => {
  // Impact Programs video data
  const impactVideos = [
    {
      id: 1,
      src: "/media/videos/pages/thechallagne.mp4",
      title: "Education Experiences",
      titleColor: "#89E717",
      actionTags: ["Explore", "Learn", "Discover"],
      description:
        "We support interactive learning, educational workshops, demonstrations, and experiences that introduce participants to new subjects and technologies.",
    },
    {
      id: 2,
      src: "/media/videos/pages/we-help.mp4",
      title: "Lifestyle Experiences",
      titleColor: "#FFD058",
      actionTags: ["Participate", "Connect", "Explore"],
      description:
        "We support wellness, recreation, and activities that encourage community participation and personal enrichment.",
    },
    {
      id: 3,
      src: "/media/videos/pages/what-we-bring.mp4",
      title: "Entertainment Experiences",
      titleColor: "#89E717",
      actionTags: ["Experience", "Celebrate", "Connect"],
      description:
        "We help bring performances, films, music, cultural events, and other live entertainment into neighborhood spaces.",
    },
    {
      id: 4,
      src: "/media/videos/pages/our-vision.mp4",
      title: "Maker Experiences",
      titleColor: "#FFD058",
      actionTags: ["Learn", "Train", "Apply"],
      description:
        "We introduce participants to the technical and creative work behind live experiences through hands-on training. Areas include production, media, technology, and event operations, with an emphasis on practical skills and career exploration.",
    },
  ];

  const impactMetrics = [
    {
      label: "Provider Bookings",
      text: "Free bookings made possible through funding or donated provider time",
    },
    {
      label: "Creatives",
      text: "Artists, educators, performers, and other providers supported",
    },
    {
      label: "Events",
      text: "Community experiences delivered with Fund support",
    },
    {
      label: "Audience",
      text: "People reached through supported experiences",
    },
    {
      label: "Training",
      text: "Participants receiving workforce training",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <Header />

      <HeroSection
        videoSrc="/media/videos/pages/harlem_s-legendary-cultural-history-v1.mp4"
        requireMux={true}
        title="Experiences Supported. <br /><span style='color: #FFD058'>Communities Reached.</span>"
        subtitle="TechRow Fund supports individual experiences and targeted training opportunities that expand access and introduce new skills. Our work spans education, lifestyle, entertainment, and workforce development."
        showActionButtons={false}
        showBottomItems={false}
        overlayColor="bg-black/70"
        height="calc(100vh - 50px)"
      />

      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>

      {/* Video Section */}
      <section>
        <VideoSlider videos={impactVideos} height="70vh" requireMux={true} />
      </section>

      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#141414" }}></div>

      {/* Measuring What We Support */}
      <section className="bg-black" style={{ backgroundColor: "#141414" }}>
        <div className="container mx-auto text-center responsive-padding">
          <h2 className="impact-heading mb-8">Measuring What We Support</h2>

          <p className="font-league text-2xl md:text-[32px] text-[#fdfdfd] mb-10">
            We track:
          </p>

          <dl className="max-w-3xl mx-auto flex flex-col gap-6 text-left">
            {impactMetrics.map((metric) => (
              <div key={metric.label}>
                <dt className="font-league font-bold text-xl md:text-2xl uppercase text-[#FFD058]">
                  {metric.label}
                </dt>
                <dd className="font-league text-lg md:text-xl text-[#fdfdfd] mt-1">
                  {metric.text}
                </dd>
              </div>
            ))}
          </dl>

          <p className="font-league text-lg md:text-2xl text-[#fdfdfd] max-w-3xl mx-auto mt-12">
            These measures help us understand how charitable contributions
            translate into experiences, participation, and opportunity.
          </p>
        </div>
      </section>

      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#141414" }}></div>

      {/* Impact Programs Section */}
      <section className="mission-section-bg footer-bg">
        <div className="container mx-auto">
          <p className="our-promise">
            <span>• Support Our Work</span>
          </p>
          <h2 className="mission-title mb-5">
            Help bring another experience
            <br /> to a community.
          </h2>

          <div className="mission-buttons mb-12">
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

export default ImpactProgramWeFunded;
