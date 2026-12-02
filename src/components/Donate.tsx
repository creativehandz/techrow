import { useEffect } from "react";
import "./Button.css";
import Header from "./Header";
import HeroSection from "./HeroSection";
import ContactForm from "./ContactForm";
import Copyright from "./Copyright";

const Donate = () => {
  useEffect(() => {
    // Load DonorBox script
    const script = document.createElement("script");
    script.src = "https://donorbox.org/widget.js";
    script.setAttribute("paypalExpress", "false");
    document.head.appendChild(script);

    // Cleanup function to remove script when component unmounts
    return () => {
      document.head.removeChild(script);
    };
  }, []);
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <Header />

      <HeroSection
        videoSrc="/media/videos/pages/donate.mp4"
        requireMux={true}
        title="Donate. Bring an Experience <br /><span style='color: #FFD058'>Closer.</span>"
        subHeading="Help Make an Experience Possible."
        subtitle="A school may have an auditorium. A community center may have a gym. A neighborhood may have an audience ready to participate. What these spaces often lack is the funding to book the people who can deliver an experience. Your contribution helps close that gap."
        showActionButtons={false}
        showBottomItems={false}
        overlayColor="bg-black/70"
        height="var(--donate-hero-height)"
      />

      {/* Gap between sections - Hidden on mobile */}
      <div
        className="hidden lg:block"
        style={{ height: "180px", backgroundColor: "#000000" }}
      ></div>

      {/* Donation Options */}
      <section className="donation-section">
        <div className="mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-center justify-center mx-auto">
            {/* DonorBox Widget - Left Side */}
            <div className="flex flex-col items-center order-2 lg:order-1">
              <h2 className="impact-heading-new mb-6 text-center">
                Bring an Experience Closer to Home.
              </h2>
              <a
                href="#donorbox-embed"
                className="hero-action-button hero-donate-button inline-block no-underline mb-8"
              >
                Donate
              </a>
              <iframe
                id="donorbox-embed"
                src="https://donorbox.org/embed/donation-campaign-6"
                name="donorbox"
                frameBorder="0"
                scrolling="no"
                allow="payment"
                className="donorbox-iframe"
                title="Donation Form"
              />

              {/* Receipt Information */}
              <div className="mt-0 max-w-sm">
                <p className="donation-receipt-text text-center">
                  A donation receipt will be emailed to you. Keep a copy for tax
                  purposes. For recurring donations, you'll receive a receipt
                  each month.
                </p>
              </div>
            </div>

            {/* Impact Section - Right Side */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start justify-center order-1 lg:order-2">
              <div className="impact-content-wrapper text-left max-w-xl">
                <h2 className="impact-heading-new mb-8 text-left">
                  Your Impact
                </h2>

                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="font-league font-bold text-2xl text-[#2D3E93]">
                      Support an Experience
                    </h3>
                    <p className="font-quicksand text-base text-[#202372] mt-2">
                      Help cover provider fees and delivery costs for
                      educational, lifestyle, and entertainment experiences.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-league font-bold text-2xl text-[#2D3E93]">
                      Support a Creative
                    </h3>
                    <p className="font-quicksand text-base text-[#202372] mt-2">
                      Create opportunities for artists, educators, performers,
                      and other providers to share their work with new
                      audiences.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-league font-bold text-2xl text-[#2D3E93]">
                      Support Workforce Training
                    </h3>
                    <p className="font-quicksand text-base text-[#202372] mt-2">
                      Help individuals develop practical skills in production,
                      media, technology, and live-event operations.
                    </p>
                  </div>
                </div>

                <p className="font-league text-lg text-[#202372] mt-8">
                  Every contribution supports our ability to bring experiences
                  and opportunities into underserved communities.
                </p>
              </div>

              {/* Tax Information */}
              <div className="mt-6 text-center  mx-auto">
                <p className="tax-info-text">
                  We are a 501(c)3 tax-exempt organization. Your donation is
                  tax-deductible. Keep your email receipt for tax records. You
                  will receive an e-mail after your donation. Questions? Contact{" "}
                  <a
                    href="mailto:info@techrowfund.org"
                    className="text-blue-600 underline"
                  >
                    info@techrowfund.org
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gap between sections - Hidden on mobile */}
      <div
        className="hidden lg:block"
        style={{ height: "180px", backgroundColor: "#000000" }}
      ></div>

      {/* Mission Section */}
      <section className="mission-section-bg footer-bg">
        <div className="container mx-auto">
          <h2 className="mission-title mb-8">Contact us</h2>

          <ContactForm />
        </div>
      </section>

      <Copyright />
    </div>
  );
};

export default Donate;
