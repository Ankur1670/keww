import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiAward,
  FiCheckCircle,
  FiCpu,
  FiGlobe,
  FiMonitor,
  FiShield,
} from "react-icons/fi";

import ttaPanelImage from "@/assets/images/tta-panel.jpg";

const benefits = [
  {
    icon: <FiShield />,
    title: "Enhanced Safety",
  },
  {
    icon: <FiGlobe />,
    title: "International Compliance",
  },
  {
    icon: <FiCheckCircle />,
    title: "Higher Reliability",
  },
  {
    icon: <FiMonitor />,
    title: "Smart Monitoring Capabilities",
  },
  {
    icon: <FiCpu />,
    title: "Future-Ready Architecture",
  },
];

export default function TTASection() {
  return (
    <section className="tta-section">
      <div className="tta-dot-pattern"></div>
      <div className="tta-circle-shape tta-circle-one"></div>
      <div className="tta-circle-shape tta-circle-two"></div>

      <div className="container position-relative">
        <div className="row align-items-center g-5">
          {/* Left Content */}
          <div className="col-lg-7">
            <div className="tta-content">
              <span className="tta-tag">
                <FiAward />
                Certified Engineering Excellence
              </span>

              <h2>
                <span>TTA Approved</span> <br />
                Panel Builder
              </h2>

              <p className="tta-description">
                KEEW Control is a TTA Approved Partner delivering IEC 61439
                compliant low-voltage switchgear and controlgear assemblies.
              </p>

              <div className="tta-benefits-box">
                <div className="tta-benefits-title">
                  <span>Benefits Include</span>
                </div>

                <div className="tta-benefits-grid">
                  {benefits.map((benefit) => (
                    <div className="tta-benefit-item" key={benefit.title}>
                      <div className="tta-benefit-icon">{benefit.icon}</div>
                      <p>{benefit.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/certifications"
                className="btn btn-primary tta-main-btn"
              >
                Learn About Certifications <FiArrowUpRight />
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-5">
            <div className="tta-image-wrap">
              <div className="tta-image-border"></div>

              <div className="tta-main-image">
                <Image
                  src={ttaPanelImage}
                  alt="TTA approved electrical control panels"
                  className="tta-image"
                />
              </div>

              <div className="tta-approved-badge">
                <div className="tta-badge-icon">
                  <FiAward />
                </div>

                <strong>TTA</strong>
                <span>Approved Panel Builder</span>
              </div>

              <div className="tta-iec-card">
                <FiShield />
                <div>
                  <strong>IEC 61439</strong>
                  <span>Compliant Assemblies</span>
                </div>
              </div>

              <div className="tta-image-label">
                <span></span>
                Built For Today. Ready For Tomorrow.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}