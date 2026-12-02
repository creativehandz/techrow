import './Button.css';
import Header from './Header';
import HeroSectionv1 from './HeroSectionv1';
import VideoSliderFundPartner from './VideoSliderFundPartner';
import Copyright from './Copyright';
import ContactForm from './ContactForm';


const FundPartnerWithUs = () => {
  // Partnership video data
  const partnershipVideos = [
    {
      id: 1,
      src: "/media/videos/pages/we-help.mp4",
      title: "Why Partner",
      titleColor: "#FFD058",
      subtitle: "Create Opportunities Through Collaboration",
      description:
        "Our partnerships help institutions host experiences, connect providers with audiences, and introduce residents to creative and technical skills. We focus on individual engagements that fit existing community spaces and schedules.",
    },
  ];

  // Second slider video data
  const partnershipVideos2 = [
    {
      id: 1,
      src: "/media/videos/pages/what-we-bring.mp4",
      title: "Immersive Experiences",
      titleColor: "#7ED321",
      subtitle: "What We Bring",
      description:
        "Support for booking educational, lifestyle, and entertainment providers to deliver community experiences.",
    },
    {
      id: 2,
      src: "/media/videos/pages/what-we-bring.mp4",
      title: "Maker Experiences",
      titleColor: "#FFD058",
      subtitle: "What We Bring",
      description:
        "Workforce training opportunities focused on production, media, technology, and live-event skills.",
    },
    {
      id: 3,
      src: "/media/videos/pages/what-we-bring.mp4",
      title: "Community Experience",
      titleColor: "#7ED321",
      subtitle: "What We Bring",
      description:
        "Relationships with schools, nonprofit organizations, and creative providers, along with experience supporting community-based initiatives.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <div className="partner-hero-section">
        <HeroSectionv1 
          videoSrc="/media/videos/pages/donate.mp4"
          requireMux={true}
          title="Bring an Experience<br />to Your Community."
          subtitle="TechRow Fund works with institutions, community organizations, creative providers, and funding partners to make more experiences possible."
          showActionButtons={false}
          showBottomItems={false}
          overlayColor="bg-black/70"
          height="100%"
        />
      </div>
      {/* Gap between sections */}
      <div style={{height: '180px', backgroundColor: '#000000'}}></div>
      
      {/* Video Section */}
      <section>
        <VideoSliderFundPartner 
          videos={partnershipVideos}
          height="70vh"
          requireMux={true}
        />
      </section>
      {/* Gap between sections */}
      <div style={{height: '180px', backgroundColor: '#000000'}}></div>

      {/* Second Video Section */}
      <section>
        <VideoSliderFundPartner 
          videos={partnershipVideos2}
          height="70vh"
          requireMux={true}
        />
      </section>
      {/* Gap between sections */}
      <div style={{height: '180px', backgroundColor: '#000000'}}></div>
      {/* Mission Section */}
      <section className="mission-section-bg footer-bg">
        <div className="container mx-auto ">
          <p className="our-promise">
            <span>•&nbsp;&nbsp;Join Us</span>
          </p>
          <p className="mission-subtitle">
            Whether you want to host an experience, contribute your time as a
            provider, or support an initiative, we welcome partnerships that
            increase community access.
          </p>
          
          <div className="mission-buttons mb-12">
            <a href="#partner-contact" className="hero-action-button hero-partner-button">
              Partner With Us
            </a>
          </div>
          
          <div id="partner-contact">
            <ContactForm />
          </div>
        </div>
      </section>

      
      <Copyright />
    </div>
  );
};

export default FundPartnerWithUs;
