import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiCheck,
  FiCpu,
  FiLayers,
  FiZap,
} from "react-icons/fi";

import aboutMain from "@/assets/images/about-main.jpg";
import aboutPanel from "@/assets/images/about-panel.jpg";
import aboutTeam from "@/assets/images/about-team.jpg";

const solutions = [
  "Electrical Panels",
  "Industrial Automation",
  "PLC & SCADA Systems",
  "EPC Projects",
  "VFD Solutions",
  "Electrical Contracting",
  "Smart Industry 4.0 Systems",
];

export default function AboutPreview() {
  return (
    <section className="about-preview-section">
      <div className="about-preview-shape about-preview-shape-one"></div>
      <div className="about-preview-shape about-preview-shape-two"></div>

      <div className="container position-relative">
        <div className="row align-items-center g-5">
          {/* Left Content */}
          <div className="col-lg-6">
            <div className="about-preview-content">
              <span className="about-preview-tag">
                <FiZap />
                About KEEW Control
              </span>

              <h2>
                Trusted Industrial Engineering Partner{" "}
                <span>Since 1987</span>
              </h2>

              <p className="about-preview-intro">
                Established in Kashipur, Uttarakhand, KEEW Control has grown
                from an electrical engineering company into a comprehensive
                industrial solutions provider.
              </p>

              <div className="about-solution-list">
                {solutions.map((solution) => (
                  <div className="about-solution-item" key={solution}>
                    <span>
                      <FiCheck />
                    </span>
                    <p>{solution}</p>
                  </div>
                ))}
              </div>

              <p className="about-preview-bottom-text">
                Every solution is designed, engineered, manufactured, tested,
                and supported by our experienced in-house team.
              </p>

              <Link href="/about-us" className="btn btn-primary about-preview-btn">
                Learn More About Us <FiArrowUpRight />
              </Link>
            </div>
          </div>

          {/* Right Image Collage */}
          <div className="col-lg-6">
            <div className="about-image-collage">
              <div className="about-main-image">
                <Image
                  src={aboutMain}
                  alt="KEEW Control industrial engineering team"
                  className="about-img"
                />
              </div>

              <div className="about-small-image about-small-image-one">
                <Image
                  src={aboutPanel}
                  alt="Electrical control panel"
                  className="about-img"
                />
              </div>

              <div className="about-small-image about-small-image-two">
                <Image
                  src={aboutTeam}
                  alt="KEEW Control technician at work"
                  className="about-img"
                />
              </div>

              <div className="about-experience-badge">
                <strong>38<span>+</span></strong>
                <p>Years of Trusted Engineering</p>
              </div>

              <div className="about-floating-chip">
                <FiCpu />
                <span>Smart Industrial Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}