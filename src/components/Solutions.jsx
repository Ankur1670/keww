import Link from "next/link";
import {
  FiArrowUpRight,
  FiBox,
  FiCpu,
  FiTool,
  FiZap,
  FiCheck,
  FiShield,
  FiSettings,
  FiLayers,
  FiHeadphones,
  FiGrid,
  FiActivity,
  FiBriefcase,
} from "react-icons/fi";

const solutions = [
  {
    number: "01",
    icon: <FiZap />,
    title: "Electrical Panel Manufacturing",
    description:
      "Engineered LT and HT panel solutions designed for performance, reliability, and safety.",
    listTitle: "Products Include:",
    items: [
      "PCC Panels",
      "MCC Panels",
      "APFC Panels",
      "AMF Panels",
      "Synchronization Panels",
      "PLC Panels",
      "VFD Panels",
      "Intelligent MCCs",
    ],
  },
  {
    number: "02",
    icon: <FiCpu />,
    title: "Industrial Automation",
    description:
      "Transform industrial operations through intelligent automation technologies.",
    listTitle: "Solutions Include:",
    items: [
      "PLC Programming",
      "SCADA Development",
      "HMI Integration",
      "IoT Monitoring",
      "Industrial Networking",
      "Process Automation",
    ],
  },
  {
    number: "03",
    icon: <FiLayers />,
    title: "Turnkey EPC Projects",
    description:
      "Complete design-build-execute capabilities for industrial electrical projects.",
    listTitle: "Services Include:",
    items: [
      "Plant Electrification",
      "Power Distribution",
      "Cable Laying",
      "Substation Works",
      "Automation Integration",
      "Commissioning & Testing",
    ],
  },
  {
    number: "04",
    icon: <FiTool />,
    title: "VFD Repair Centre",
    description:
      "Component-level diagnosis and repair for all major Variable Frequency Drive brands.",
    listTitle: "Capabilities Include:",
    items: [
      "PCB Repair",
      "Component Replacement",
      "Recommissioning",
      "VFD Maintenance",
      "Drive Testing",
    ],
  },
];

const whyChoose = [
  {
    icon: <FiGrid />,
    title: "Comprehensive Under One Roof",
    text: "Design, manufacturing, automation, testing, installation, and support managed internally.",
  },
  {
    icon: <FiShield />,
    title: "Zero-Defect Manufacturing",
    text: "Multi-stage inspection processes and rigorous testing ensure reliable performance.",
  },
  {
    icon: <FiSettings />,
    title: "Advanced Manufacturing Infrastructure",
    text: "CNC Laser Cutting • CNC Sheet Metal Bending • Busbar Processing • CAD/CAM Design Engineering",
  },
  {
    icon: <FiActivity />,
    title: "Future-Ready Automation",
    text: "PLC • SCADA • IIoT • VFD • Smart MCC • Industry 4.0 Integration",
  },
  {
    icon: <FiBox />,
    title: "Premium Material Standards",
    text: "Tata Steel • Hindalco • LAPP • KEI • Havells • Siemens • Schneider Electric • ABB",
  },
  {
    icon: <FiHeadphones />,
    title: "Dedicated Support",
    text: "24×7 Technical Assistance • AMC Services • Shutdown Support • On-Site Service",
  },
];

const industries = [
  {
    icon: <FiTool />,
    title: "Manufacturing",
    items: [
      "Paper Mills",
      "Textile",
      "Packaging",
      "Automotive",
      "Process Industries",
    ],
  },
  {
    icon: <FiBriefcase />,
    title: "Infrastructure",
    items: [
      "Government Projects",
      "Commercial Buildings",
      "Institutional Facilities",
    ],
  },
  {
    icon: <FiZap />,
    title: "Energy",
    items: ["Power Plants", "Renewable Energy", "Utilities"],
  },
  {
    icon: <FiActivity />,
    title: "Process Industries",
    items: ["Chemical", "Pharmaceutical", "Food Processing"],
  },
];

export default function Solutions() {
  return (
    <section className="solutions-section">
      <div className="solutions-bg-line solutions-bg-line-one"></div>
      <div className="solutions-bg-line solutions-bg-line-two"></div>

      <div className="container position-relative">
        {/* Main Heading */}
        <div className="solutions-main-heading text-center">
          <span className="solutions-tag">What We Do</span>

          <h2>
            Comprehensive Solutions <span>Under One Roof</span>
          </h2>

          <p>
            From manufacturing to automation and complete project execution,
            KEEW Control delivers integrated industrial engineering solutions.
          </p>
        </div>

        {/* Solution Cards */}
        <div className="row g-4">
          {solutions.map((solution) => (
            <div className="col-lg-6" key={solution.number}>
              <article className="solution-card">
                <span className="solution-number">{solution.number}</span>

                <div className="solution-card-top">
                  <div className="solution-icon">{solution.icon}</div>

                  <div>
                    <h3>{solution.title}</h3>
                    <p>{solution.description}</p>
                  </div>
                </div>

                <div className="solution-list-wrap">
                  <h4>{solution.listTitle}</h4>

                  <ul className="solution-list">
                    {solution.items.map((item) => (
                      <li key={item}>
                        <FiCheck />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="solution-card-corner"></span>
              </article>
            </div>
          ))}
        </div>

        {/* Why Choose */}
        <div className="why-keew-block">
          <div className="why-keew-heading">
            <span className="solutions-tag">Why Choose KEEW Control</span>
            <h2>
              Engineering Excellence <span>Backed By Experience</span>
            </h2>
          </div>

          <div className="row g-3">
            {whyChoose.map((item) => (
              <div className="col-lg-4 col-md-6" key={item.title}>
                <div className="why-keew-card">
                  <div className="why-keew-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="industries-block">
          <div className="row align-items-end g-4">
            <div className="col-lg-5">
              <div className="industries-heading">
                <span className="solutions-tag">Industries Section</span>

                <h2>
                  Industries <span>We Serve</span>
                </h2>

                <p>
                  Our engineering solutions support critical industrial,
                  commercial, and infrastructure operations across India.
                </p>

                <Link href="/industries" className="btn btn-primary industries-btn">
                  Explore Industries <FiArrowUpRight />
                </Link>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="row g-3">
                {industries.map((industry) => (
                  <div className="col-md-6" key={industry.title}>
                    <div className="industry-card">
                      <div className="industry-card-head">
                        <span>{industry.icon}</span>
                        <h3>{industry.title}</h3>
                      </div>

                      <div className="industry-pills">
                        {industry.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}