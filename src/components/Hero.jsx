import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiDownload, FiCheckCircle } from "react-icons/fi";
import heroImage from "@/assets/images/hero-industrial.jpg";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-grid-pattern"></div>
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="container position-relative">
        <div className="row align-items-center hero-row">
          {/* Left Content */}
          <div className="col-lg-7">
            <div className="hero-content">
              <div className="hero-eyebrow">
                <span className="eyebrow-line"></span>
                <span>Engineering Intelligent Electrical & Automation Solutions</span>
              </div>

              <h1>
                Powering Industries Through{" "}
                <span>Smart Engineering, Automation</span> & Electrical
                Excellence
              </h1>

              <p className="hero-description">
                For over 38 years, KEEW Control has delivered reliable
                electrical infrastructure, industrial automation systems,
                control panels, and turnkey engineering solutions that help
                industries operate safer, smarter, and more efficiently.
              </p>

              <p className="hero-description hero-description-second">
                From electrical panel manufacturing and PLC-SCADA integration
                to complete turnkey project execution, we provide end-to-end
                solutions designed to meet the evolving demands of modern
                industry.
              </p>

              <div className="hero-actions">
                <Link href="/contact-us" className="btn btn-primary hero-primary-btn">
                  Request a Consultation <FiArrowUpRight />
                </Link>

                <a
                  href="/company-profile.pdf"
                  className="btn hero-outline-btn"
                  download
                >
                  <FiDownload /> Download Company Profile
                </a>
              </div>

              <div className="hero-trust-list">
                <div>
                  <FiCheckCircle />
                  <span>38+ Years of Industry Experience</span>
                </div>

                <div>
                  <FiCheckCircle />
                  <span>End-to-End Turnkey Solutions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-5">
            <div className="hero-visual">
              <div className="hero-image-frame">
                <Image
                  src={heroImage}
                  alt="KEEW industrial electrical automation control panel"
                  priority
                  className="hero-image"
                />
              </div>

              <div className="hero-experience-card">
                <strong>38<span>+</span></strong>
                <p>Years of Engineering Excellence</p>
              </div>

              <div className="hero-floating-label">
                <span className="label-dot"></span>
                Automation • Electrical • Control
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-bottom-line"></div>
    </section>
  );
}