import { useState } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import "./Button.css";
import Copyright from "./Copyright";
import Footer from "./Footer";
import Header from "./Header";
import HeroSection from "./HeroSection";
import VideoSlider from "./VideoSlider";
import VideoSlider2 from "./VideoSlider2";

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuClosing, setIsMenuClosing] = useState(false);

  // Client logos data
  const clientLogos = [
    { id: 1, src: "/media/images/clients/afi.png", alt: "AFI" },
    { id: 2, src: "/media/images/clients/baltimore.png", alt: "Baltimore" },
    {
      id: 3,
      src: "/media/images/clients/cartoon-network.png",
      alt: "Cartoon Network",
    },
    { id: 4, src: "/media/images/clients/cnn.png", alt: "CNN" },
    { id: 5, src: "/media/images/clients/felix.png", alt: "Felix" },
    { id: 6, src: "/media/images/clients/nassau.png", alt: "Nassau" },
    { id: 7, src: "/media/images/clients/nyc.png", alt: "NYC" },
    { id: 8, src: "/media/images/clients/nyt-1.png", alt: "New York Times" },
    { id: 9, src: "/media/images/clients/peconic.png", alt: "Peconic" },
    { id: 10, src: "/media/images/clients/suffolk.png", alt: "Suffolk" },
    { id: 11, src: "/media/images/clients/tribeca.png", alt: "Tribeca" },
  ];

  // Sample video data - you can replace with actual video files
  const sliderVideos = [
    {
      id: 1,
      src: "/media/videos/pages/thechallagne.mp4",
      title: "The Challenge",
      titleColor: "#89E717",
      subtitle: "The Cost of Access",
      description:
        "Schools and community organizations have spaces and audiences for quality experiences, but booking providers can be expensive. Talent fees, equipment, and production costs often exceed available budgets, limiting the experiences these institutions can offer. TechRow Fund helps reduce these financial barriers.",
    },
    {
      id: 2,
      src: "/media/videos/hero/techrow_montage_new-v1.mp4",
      title: "Immersive Experiences",
      subtitle: "Education • Lifestyle • Entertainment",
      titleColor: "#FFD058",
      description:
        "We fund and facilitate experiences that bring educational workshops, wellness activities, cultural events, performances, and entertainment into local communities. By supporting provider bookings and donated services, we make experiences available at no cost to participating communities.",
    },
    {
      id: 3,
      src: "/media/videos/hero/techrow_montage_new-v1.mp4",
      title: "Maker Experiences",
      titleColor: "#89E717",
      subtitle: "Workforce Development",
      description:
        "We provide hands-on training in the skills needed to produce and deliver experiences, including sound, lighting, stagecraft, media production, streaming, and emerging technologies. These opportunities introduce participants to careers in creative production and live entertainment.",
    },
  ];

  // Second slider video data
  const sliderVideos2 = [
    {
      id: 1,
      src: "/media/videos/pages/our-vision.mp4",
      title: "Why It Works",
      titleColor: "#7ED321",
      subtitle: "Making Better Use of Existing Spaces",
      description:
        "Schools, recreation centers, and community facilities provide accessible locations for bringing people together. Our support helps these institutions book providers and host experiences without taking on costs they may be unable to cover.",
    },
    {
      id: 2,
      src: "/media/videos/hero/techrow_montage_new-v1.mp4",
      title: "Our Vision",
      titleColor: "#FFD058",
      subtitle: "More Access. More Opportunity.",
      description:
        "We envision communities where quality experiences are regularly available close to home, local creatives have more opportunities to share their work, and residents can develop skills for careers in the experience economy.",
    },
    {
      id: 3,
      src: "/media/videos/hero/techrow_montage_new-v1.mp4",
      title: "Programs We've Funded",
      titleColor: "#89E717",
      subtitle: "Experiences Across Education, Lifestyle, and Entertainment",
      description:
        "We've supported experiences involving immersive technology, creative media, music, gaming, robotics, and professional development. These initiatives have introduced participants to new technologies, creative disciplines, and learning opportunities.",
      exploreButton: "Explore Our Impact",
      exploreHref: "/impact-program-we-funded",
    },
    {
      id: 4,
      src: "/media/videos/pages/our-vision.mp4",
      title: "Join Us",
      titleColor: "#FFD058",
      subtitle: "Donate. Bring an Experience Closer.",
      description:
        "Help bring education, lifestyle, and entertainment experiences to communities with limited access.",
      links: [
        { label: "Donate", href: "/donate", variant: "donate" as const },
        {
          label: "Partner With Us",
          href: "/fund-partner-with-us",
          variant: "partner" as const,
        },
        {
          label: "Bring Us to Your Community",
          href: "/fund-partner-with-us",
          variant: "community" as const,
        },
      ],
    },
  ];

  const handleMenuToggle = () => {
    if (isMenuOpen) {
      setIsMenuClosing(true);
      setTimeout(() => {
        setIsMenuOpen(false);
        setIsMenuClosing(false);
      }, 250); // Match Swiper animation duration
    } else {
      setIsMenuOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <Header
        onMenuToggle={handleMenuToggle}
        isMenuOpen={isMenuOpen}
        isMenuClosing={isMenuClosing}
      />

      <HeroSection
        videoSrc="/media/videos/hero/techrow_montage_new-v1.mp4"
        requireMux={true}
        title="More Experiences. <span style='color: #FFD058'>Closer to Home.</span>"
        subtitle="TechRow Fund expands access to education, lifestyle, and entertainment experiences in underserved communities. Your donation helps bring educators, artists, performers, and other providers into neighborhood spaces."
        showActionButtons={true}
        showBottomItems={false}
        overlayColor="bg-black/60"
      />

      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>

      {/* Spiderman Kid Section */}
      <div className="bg-gray-100 relative spiderman-section">
        <img
          src="/media/images/sections/spiderman-kid-v1.jpg"
          alt="Spiderman Kid"
          className="w-full spiderman-image object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "#0f0f0f5e" }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto relative px-4  max-w-none sm:px-6 lg:px-8 lg:w-full lg:max-w-none xl:w-full 2xl:w-full">
            <div className="w-full sm:max-w-3/4 lg:max-w-5/6 xl:max-w-3/4 tablet-landscape-full-width mobile-landscape-full-width">
              <p className="neighborhood-eyebrow">Why Experiences Matter</p>
              <h2 className="neighborhood-text text-left">
                Gather. Connect.{" "}
                <span style={{ color: "#FFD058" }}>Discover.</span>
              </h2>
              <p className="neighborhood-paragraph text-left mt-6 max-w-[860px]">
                Local experiences create opportunities for learning, recreation,
                cultural participation, and community engagement. They also
                introduce audiences to new interests, ideas, and creative talent.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>

      {/* Video Slider Section */}
      <div className="video-slider-section">
        <VideoSlider videos={sliderVideos} requireMux={true} />
      </div>
      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>

      {/* Second Video Slider Section */}
      <div className="video-slider-section">
        <VideoSlider2 videos={sliderVideos2} requireMux={true} />
      </div>
      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>
      {/* Customers and Partners Section */}
      <div
        className="customers-partners-bg"
        style={{
          height: "556px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div className="w-full">
          <div className="text-center mb-12">
            <h2 className="customers-partners-title">Some of Our Partners</h2>
          </div>

          {/* Logo Slider */}
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={0}
            slidesPerView={7}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            navigation={false}
            breakpoints={{
              320: {
                slidesPerView: 2,
                spaceBetween: 5,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 8,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 10,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 12,
              },
              1536: {
                slidesPerView: 8,
                spaceBetween: 15,
              },
            }}
            className="client-logos-swiper"
          >
            {clientLogos.map((logo) => (
              <SwiperSlide key={logo.id}>
                <div className="flex items-center justify-center p-4">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={`max-w-full h-16 object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 ${
                      logo.alt === "Cartoon Network"
                        ? "filter-none"
                        : "filter brightness-0 invert"
                    }`}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      {/* Gap between sections */}
      <div style={{ height: "180px", backgroundColor: "#000000" }}></div>
      <Footer />
      <Copyright />
    </div>
  );
};

export default HomePage;
