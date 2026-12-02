import './Button.css';
import { Link } from 'react-router-dom';
import ContactForm from './ContactForm';

const Footer = () => {
  return (
    <footer className="footer-bg footer-container">
      <div className="w-full sm:w-3/4 mx-auto py-12 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
        <div className="w-full">
          <h2 className="footer-title">Donate. Bring an Experience Closer.</h2>
          
          {/* Footer Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link to="/donate" className="footer-button inline-block no-underline">
              Donate
            </Link>
            <Link to="/fund-partner-with-us" className="footer-button inline-block no-underline">
              Partner With Us
            </Link>
            <Link to="/fund-partner-with-us" className="footer-button inline-block no-underline">
              Bring Us to Your Community
            </Link>
          </div>
          
          {/* Footer Description */}
          <div className="text-center mb-12">
            <p className="footer-description">
              Help bring education, lifestyle, and entertainment experiences to communities with limited access.
            </p>
          </div>
          
          {/* Contact Form Section */}
          <div className="w-full max-w-4xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;