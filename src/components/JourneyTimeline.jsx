"use client";

import { useState } from "react";
import {
  FiMapPin,
  FiTool,
  FiCpu,
  FiActivity,
  FiAward,
  FiShield,
} from "react-icons/fi";

const timeline = [
  {
    year: "1987",
    icon: <FiMapPin />,
    title: "Founded in Kashipur, Uttarakhand",
    description:
      "KEEW Control was established in Kashipur, Uttarakhand with a vision of delivering dependable industrial electrical engineering solutions.",
  },
  {
    year: "1995",
    icon: <FiTool />,
    title: "Expanded into Turnkey EPC Projects",
    description:
      "Successfully expanded engineering capabilities into complete design, manufacturing, installation and commissioning of turnkey electrical projects.",
  },
  {
    year: "2005",
    icon: <FiCpu />,
    title: "Industrial Automation Systems Introduced",
    description:
      "Introduced PLC, SCADA and industrial automation systems helping industries improve productivity and operational efficiency.",
  },
  {
    year: "2015",
    icon: <FiActivity />,
    title: "Smart Automation & IoT Solutions Added",
    description:
      "Integrated Industry 4.0 technologies including smart monitoring, IoT connectivity and intelligent automation systems.",
  },
  {
    year: "2024",
    icon: <FiAward />,
    title: "TTA Approved Partner",
    description:
      "Recognized as a trusted TTA Approved Partner delivering world-class low voltage switchgear solutions.",
  },
  {
    year: "ISO",
    icon: <FiShield />,
    title: "ISO 9001:2015 Certified",
    description:
      "Continuing our commitment towards quality management, customer satisfaction and engineering excellence.",
  },
];

export default function JourneyTimeline() {
  const [active, setActive] = useState(0);

  return (
    <section className="journey-roadmap">

      <div className="container">

        <div className="section-heading text-center">

          <span className="section-tag">
            Our Journey
          </span>

          <h2>
            Engineering Growth <span>Since 1987</span>
          </h2>

          <p>
            Every milestone reflects our commitment to innovation,
            industrial excellence and customer success.
          </p>

        </div>

        {/* Timeline */}

        <div className="roadmap-wrapper">

          <div className="road-line"></div>

          {timeline.map((item, index) => (

            <button
              key={item.year}
              className={`road-node ${
                active === index ? "active" : ""
              }`}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
            >

              <div className="road-icon">

                {item.icon}

              </div>

              <span>{item.year}</span>

            </button>

          ))}

        </div>

        {/* Card */}

        <div className="journey-detail-card">

          <div className="journey-year">

            {timeline[active].year}

          </div>

          <div className="journey-content">

            <h3>

              {timeline[active].title}

            </h3>

            <p>

              {timeline[active].description}

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}