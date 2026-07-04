import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiChevronRight,
  FiClock,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiTwitter,
  FiZap,
} from "react-icons/fi";

import logo from "@/assets/images/logo.png";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Products", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Projects", href: "/projects" },
];

const serviceLinks = [
  { name: "Electrical Panels", href: "/products" },
  { name: "Industrial Automation", href: "/services" },
  { name: "PLC & SCADA Systems", href: "/services" },
  { name: "Turnkey EPC Projects", href: "/services" },
  { name: "VFD Repair Centre", href: "/services" },
  { name: "Electrical Contracting", href: "/services" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top-glow footer-top-glow-one"></div>
      <div className="footer-top-glow footer-top-glow-two"></div>
      <div className="footer-grid-pattern"></div>

      {/* Top CTA */}
      <div className="container position-relative">
        <div className="footer-cta-strip">
          <div className="footer-cta-icon">
            <FiZap />
          </div>

          <div className="footer-cta-content">
            <span>Need An Engineering Partner?</span>
            <h2>Let&apos;s Build Smarter Industrial Systems Together.</h2>
          </div>

          <Link href="/contact-us" className="btn btn-primary footer-cta-btn">
            Get a Quote <FiArrowUpRight />
          </Link>
        </div>
      </div>

      {/* Footer Main */}
      <div className="container position-relative">
        <div className="footer-main">
          <div className="row g-4">
            {/* Company */}
            <div className="col-xl-4 col-lg-4">
              <div className="footer-brand-column">
                <Link href="/" className="footer-logo">
                  <Image
                    src={logo}
                    alt="KEEW Control Logo"
                    className="footer-logo-image"
                  />
                </Link>

                <p>
                  KEEW Control delivers reliable electrical infrastructure,
                  industrial automation, control panels, and turnkey
                  engineering solutions for industries across India.
                </p>

                <div className="footer-socials">
                  <a href="#" aria-label="LinkedIn">
                    <FiLinkedin />
                  </a>

                  <a href="#" aria-label="Facebook">
                    <FiFacebook />
                  </a>

                  <a href="#" aria-label="Instagram">
                    <FiInstagram />
                  </a>

                  <a href="#" aria-label="Twitter">
                    <FiTwitter />
                  </a>
                </div>

                <div className="footer-certified">
                  <span>
                    <FiZap />
                  </span>
                  <div>
                    <strong>Engineering Excellence Since 1987</strong>
                    <p>Trusted Industrial Solutions Partner</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6">
              <div className="footer-links-column">
                <h3>Quick Links</h3>

                <ul>
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href}>
                        <FiChevronRight />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Services */}
            <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
              <div className="footer-links-column">
                <h3>Our Solutions</h3>

                <ul>
                  {serviceLinks.map((link) => (
                    <li key={link.name}>
                      <Link href={link.href}>
                        <FiChevronRight />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact */}
            <div className="col-xl-3 col-lg-3 col-md-4">
              <div className="footer-contact-column">
                <h3>Contact Information</h3>

                <ul className="footer-contact-list">
                  <li>
                    <span className="footer-contact-icon">
                      <FiMapPin />
                    </span>
                    <p>
                      Kashipur, Uttarakhand
                      <br />
                      India
                    </p>
                  </li>

                  <li>
                    <span className="footer-contact-icon">
                      <FiPhone />
                    </span>
                    <a href="tel:+919999999999">+91 99999 99999</a>
                  </li>

                  <li>
                    <span className="footer-contact-icon">
                      <FiMail />
                    </span>
                    <a href="mailto:info@keewcontrol.com">
                      info@keewcontrol.com
                    </a>
                  </li>

                  <li>
                    <span className="footer-contact-icon">
                      <FiClock />
                    </span>
                    <p>
                      Mon - Sat: 9:00 AM - 6:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </li>
                </ul>

                <Link href="/contact-us" className="footer-contact-btn">
                  Talk to an Expert <FiSend />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>
              © {new Date().getFullYear()} KEEW Control. All Rights Reserved.
            </p>

            <div className="footer-bottom-links">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span></span>
              <Link href="/terms-and-conditions">Terms & Conditions</Link>
            </div>

            <a href="#top" className="footer-scroll-top" aria-label="Go to top">
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}