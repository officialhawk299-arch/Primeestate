import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo */}
        <div className="footer-column">
          <h2 className="footer-logo">
            Prime<span>Estate</span>
          </h2>
          <p>
            Discover premium apartments, villas and commercial properties.
            Helping people find their perfect home with confidence.
          </p>
          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/add-property">Sell Property</Link>
          <Link to="/my-properties">My Properties</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact</h3>
          <p>
            <FaMapMarkerAlt />
            Chicago, USA
          </p>
          <p>
            <FaPhoneAlt />
            +1 312-555-1234
          </p>
          <p>
            <FaEnvelope />
            support@primeestate.com
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 PrimeEstate. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;