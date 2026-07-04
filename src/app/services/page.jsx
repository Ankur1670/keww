import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Industrial Electrical & Automation Services | EPC, PLC, SCADA & VFD Solutions | KEEW Control",
    description:
        "Explore KEEW Control's industrial electrical services including automation, PLC programming, SCADA integration, EPC contracting, electrical installation, VFD repair, testing, commissioning, and maintenance.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiCheck,
    FiArrowRight,
    FiZap,
    FiCpu,
    FiTool,
    FiSettings,
    FiMonitor,
    FiWifi,
    FiClipboard,
    FiRefreshCw,
    FiShield,
    FiTrendingUp,
    FiTrendingDown,
    FiAward,
    FiTag,
    FiBarChart2,
    FiInfo,
    FiArrowUpRight,FiPhoneCall,

} from "react-icons/fi";
import ctaBg from "@/assets/images/cta-bg.jpg";

import service1 from "@/assets/images/gallery-1.jpg";
import service2 from "@/assets/images/gallery-2.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import serviceIntro from "@/assets/images/product-introduction.jpg";
import GallerySection from "@/components/GallerySection";
/*=========================================
SERVICE SHOWCASE — DATA
=========================================*/

// Only two source images available — cycled across all 9 services
const images = [service1, service2];

// Icon shown in the image-side badge, per service (thematic, not content)
const headIcons = [
    FiCpu,        // 01 Electrical Design & Engineering
    FiTool,       // 02 Panel Manufacturing
    FiSettings,   // 03 PLC Programming & Automation
    FiMonitor,    // 04 SCADA
    FiWifi,       // 05 Industrial IoT
    FiClipboard,  // 06 Turnkey EPC
    FiTool,       // 07 Installation & Commissioning
    FiRefreshCw,  // 08 VFD Repair Centre
    FiShield,     // 09 AMC
];

// Icons cycled for 'grid' type mini-cards — purely visual, not a claim
const gridIcons = [FiShield, FiTrendingDown, FiZap, FiTrendingUp];

// Icon per section type, for the panel header
const sectionTypeIcon = {
    checklist: FiClipboard,
    grid: FiAward,
    process: FiSettings,
    tags: FiTag,
    table: FiBarChart2,
    note: FiInfo,
};

const services = [

    {
        number: "01",

        title: "Electrical System Design & Engineering",

        subtitle: "Power Infrastructure Designed for Reliability",

        description: "Our engineering team develops customized electrical solutions aligned with industry standards, operational requirements, and future scalability.",

        sections: [
            {
                heading: "Services Include",
                type: "checklist",
                items: [
                    "Load Calculation",
                    "Electrical Design",
                    "Single Line Diagrams",
                    "Panel Design",
                    "Cable Sizing",
                    "Protection Coordination",
                    "Power Distribution Planning"
                ]
            },
            {
                heading: "Benefits",
                type: "grid",
                items: [
                    "Improved System Reliability",
                    "Reduced Operational Risk",
                    "Higher Energy Efficiency",
                    "Future Expansion Capability"
                ]
            }
        ]

    },

    {
        number: "02",

        title: "Electrical Panel Manufacturing",

        subtitle: "Custom-Built Panels for Industrial Applications",

        description: "We design and manufacture a wide range of low-voltage and automation panels for diverse industries.",

        sections: [
            {
                heading: "Manufacturing Capabilities",
                type: "checklist",
                items: [
                    "PCC Panels",
                    "MCC Panels",
                    "APFC Panels",
                    "AMF Panels",
                    "PLC Panels",
                    "VFD Panels",
                    "Synchronization Panels",
                    "Intelligent MCCs"
                ]
            },
            {
                heading: "Manufacturing Process",
                type: "process",
                items: [
                    "Engineering",
                    "Fabrication",
                    "Assembly",
                    "Testing",
                    "Inspection",
                    "Dispatch"
                ]
            }
        ]

    },

    {
        number: "03",

        title: "PLC Programming & Automation Solutions",

        subtitle: "Intelligent Automation for Modern Industry",

        description: "Our automation engineers develop customized control systems that improve productivity and process consistency.",

        sections: [
            {
                heading: "Solutions Include",
                type: "checklist",
                items: [
                    "PLC Programming",
                    "HMI Development",
                    "Industrial Networking",
                    "Machine Automation",
                    "Process Automation",
                    "Remote Monitoring"
                ]
            },
            {
                heading: "Supported Platforms",
                type: "tags",
                items: [
                    "Siemens",
                    "Schneider Electric",
                    "ABB",
                    "Mitsubishi",
                    "Delta",
                    "Allen Bradley"
                ]
            }
        ]

    },

    {
        number: "04",

        title: "SCADA Development & System Integration",

        subtitle: "Real-Time Visibility & Operational Control",

        description: "SCADA systems provide centralized monitoring, reporting, alarm management, and performance analytics.",

        sections: [
            {
                heading: "Features",
                type: "checklist",
                items: [
                    "Live Monitoring",
                    "Alarm Management",
                    "Historical Data Logging",
                    "Production Reporting",
                    "Remote Access",
                    "Cloud Integration"
                ]
            },
            {
                heading: "Business Benefits",
                type: "table",
                rows: [
                    { label: "Downtime Reduction", value: "High" },
                    { label: "Productivity Improvement", value: "High" },
                    { label: "Energy Monitoring", value: "Advanced" },
                    { label: "Process Visibility", value: "Complete" }
                ]
            }
        ]

    },

    {
        number: "05",

        title: "Industrial IoT & Smart Factory Solutions",

        subtitle: "Industry 4.0 Enabled Systems",

        description: "Transform traditional operations into connected, data-driven industrial environments.",

        sections: [
            {
                heading: "Capabilities",
                type: "checklist",
                items: [
                    "IIoT Integration",
                    "Smart Dashboards",
                    "Predictive Maintenance",
                    "Asset Monitoring",
                    "Energy Analytics",
                    "Cloud Connectivity"
                ]
            }
        ]

    },

    {
        number: "06",

        title: "Turnkey EPC Projects",

        subtitle: "Complete Project Responsibility",

        description: "We handle every phase of project execution under one contract and one point of accountability.",

        sections: [
            {
                heading: "Scope Includes",
                type: "checklist",
                items: [
                    "Site Survey",
                    "Engineering",
                    "Procurement",
                    "Manufacturing",
                    "Installation",
                    "Testing",
                    "Commissioning",
                    "Training"
                ]
            },
            {
                heading: "Industries Served",
                type: "tags",
                items: [
                    "Manufacturing",
                    "Process Industries",
                    "Government Projects",
                    "Commercial Infrastructure",
                    "Energy Sector"
                ]
            }
        ]

    },

    {
        number: "07",

        title: "Installation & Commissioning",

        subtitle: "Reliable Deployment & Startup Support",

        description: "Our engineers ensure systems are installed correctly and perform as designed.",

        sections: [
            {
                heading: "Services Include",
                type: "checklist",
                items: [
                    "Equipment Installation",
                    "Cable Laying",
                    "Panel Erection",
                    "Testing",
                    "Calibration",
                    "System Validation"
                ]
            }
        ]

    },

    {
        number: "08",

        title: "VFD Repair Centre",

        subtitle: "Component-Level Repair Expertise",

        description: "We provide advanced repair and recommissioning services for industrial Variable Frequency Drives.",

        sections: [
            {
                heading: "Capabilities",
                type: "checklist",
                items: [
                    "PCB Level Diagnostics",
                    "Component Replacement",
                    "Fault Analysis",
                    "Recommissioning",
                    "Functional Testing"
                ]
            },
            {
                heading: "Supported Brands",
                type: "tags",
                items: [
                    "Siemens",
                    "Danfoss",
                    "ABB",
                    "Schneider",
                    "Delta",
                    "Yaskawa",
                    "Mitsubishi"
                ]
            },
            {
                heading: "Warranty",
                type: "note",
                text: "3–6 Months on Repaired Drives"
            }
        ]

    },

    {
        number: "09",

        title: "Annual Maintenance Contracts (AMC)",

        subtitle: "Long-Term Reliability & Support",

        description: "Prevent failures before they happen through structured maintenance programs.",

        sections: [
            {
                heading: "AMC Coverage",
                type: "checklist",
                items: [
                    "Preventive Maintenance",
                    "Breakdown Support",
                    "Health Audits",
                    "Emergency Visits",
                    "Technical Assistance"
                ]
            },
            {
                heading: "Benefits",
                type: "grid",
                items: [
                    "Reduced Downtime",
                    "Longer Equipment Life",
                    "Improved Reliability",
                    "Predictable Maintenance Costs"
                ]
            }
        ]

    }

];

/*=========================================
SERVICE SHOWCASE — SECTION BODY RENDERER
=========================================*/

function SectionBody({ section }) {

    switch (section.type) {

        case "grid":
            return (
                <div className="showcase-grid">
                    {
                        section.items.map((item, i) => {
                            const GIcon = gridIcons[i % gridIcons.length];
                            return (
                                <div className="showcase-grid__card" key={item}>
                                    <span className="showcase-grid__icon">
                                        <GIcon />
                                    </span>
                                    <span className="showcase-grid__label">
                                        {item}
                                    </span>
                                </div>
                            );
                        })
                    }
                </div>
            );

        case "process":
            return (
                <div className="showcase-flow">
                    {
                        section.items.map((item, i) => (
                            <div className="showcase-flow__step" key={item}>
                                <span className="showcase-flow__chip">
                                    <span className="showcase-flow__num">{i + 1}</span>
                                    {item}
                                </span>
                                {
                                    i !== section.items.length - 1 &&
                                    <FiArrowRight className="showcase-flow__arrow" />
                                }
                            </div>
                        ))
                    }
                </div>
            );

        case "tags":
            return (
                <div className="showcase-tags">
                    {
                        section.items.map(item => (
                            <span className="showcase-tags__pill" key={item}>
                                {item}
                            </span>
                        ))
                    }
                </div>
            );

        case "table":
            return (
                <div className="showcase-table">
                    {
                        section.rows.map(row => (
                            <div className="showcase-table__row" key={row.label}>
                                <span className="showcase-table__label">{row.label}</span>
                                <span className="showcase-table__value">{row.value}</span>
                            </div>
                        ))
                    }
                </div>
            );

        case "note":
            return (
                <p className="showcase-note">
                    {section.text}
                </p>
            );

        case "checklist":
        default:
            return (
                <ul className="showcase-list">
                    {
                        section.items.map(item => (
                            <li key={item}>
                                <FiCheck />
                                {item}
                            </li>
                        ))
                    }
                </ul>
            );

    }

}

export default function ServicePage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Comprehensive Industrial Engineering Services"
                    currentPage="Services"
                    backgroundImage={aboutBanner}
                />

                {/* Company Introduction */}
                <section className="service-intro-section">

                    <div className="container">

                        <div className="row align-items-center g-5">

                            <div className="col-lg-6">

                                <div className="service-intro-content">

                                    <span className="section-tag">
                                        Introduction
                                    </span>

                                    <h2>
                                        End-to-End <span>Industrial Engineering Services</span>
                                    </h2>

                                    <p>
                                        KEEW Control delivers end-to-end industrial engineering services that help organizations improve operational efficiency, reduce downtime, optimize energy consumption, and accelerate digital transformation.
                                    </p>

                                    <p>
                                        From design and engineering to commissioning and long-term support, we provide complete lifecycle solutions for electrical and automation systems.
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="service-intro-image">

                                    <Image
                                        src={serviceIntro}
                                        alt="Industrial Engineering Services"
                                        priority
                                    />

                                    <div className="experience-badge">

                                        <h3>38+</h3>

                                        <span>Years of Experience</span>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/* Service Overview */}
                <section className="service-overview">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Service Overview
                            </span>

                            <h2>
                                Engineering Solutions <span>Under One Roof</span>
                            </h2>

                        </div>

                        <div className="service-list">

                            <article className="service-item">

                                <div className="service-count">
                                    01
                                </div>

                                <div className="service-info">

                                    <h3>
                                        Electrical Engineering
                                    </h3>

                                    <p>
                                        Design, installation, testing, commissioning, and maintenance of industrial electrical systems.
                                    </p>

                                </div>

                                <div className="service-icon">
                                    <FiSettings />
                                </div>

                            </article>

                            <article className="service-item">

                                <div className="service-count">
                                    02
                                </div>

                                <div className="service-info">

                                    <h3>
                                        Industrial Automation
                                    </h3>

                                    <p>
                                        PLC, SCADA, HMI, VFD, Industrial IoT, and smart factory solutions.
                                    </p>

                                </div>

                                <div className="service-icon">
                                    <FiCpu />
                                </div>

                            </article>

                            <article className="service-item">

                                <div className="service-count">
                                    03
                                </div>

                                <div className="service-info">

                                    <h3>
                                        EPC Contracting
                                    </h3>

                                    <p>
                                        Turnkey electrical infrastructure and industrial project execution.
                                    </p>

                                </div>

                                <div className="service-icon">
                                    <FiZap />
                                </div>

                            </article>

                            <article className="service-item">

                                <div className="service-count">
                                    04
                                </div>

                                <div className="service-info">

                                    <h3>
                                        Technical Support
                                    </h3>

                                    <p>
                                        Maintenance contracts, shutdown support, troubleshooting, and repairs.
                                    </p>

                                </div>

                                <div className="service-icon">
                                    <FiTool />
                                </div>

                            </article>

                        </div>

                    </div>

                </section>

                {/* Service Showcase — all 9 services */}
                <section className="service-showcase">

                    <div className="container">

                        {
                            services.map((service, index) => {

                                const HeadIcon = headIcons[index % headIcons.length];
                                const image = images[index % images.length];
                                const reversed = index % 2 !== 0;

                                const [primarySection, secondarySection, tertiarySection] = service.sections;

                                return (

                                    <div
                                        className={`row align-items-center showcase-block ${reversed ? "flex-lg-row-reverse" : ""}`}
                                        key={service.number}
                                    >

                                        {/* IMAGE SIDE */}
                                        <div className="col-lg-5">

                                            <div className="showcase-media">

                                                <span className="showcase-media__bar" />

                                                <div className="showcase-media__frame">

                                                    <Image src={image} alt={service.title} />

                                                    <span className="showcase-media__chip">
                                                        <FiZap /> KEEW Engineered
                                                    </span>

                                                </div>

                                                <div className="showcase-media__badge">
                                                    <span className="showcase-media__badge-no">
                                                        {service.number}
                                                    </span>
                                                    <span className="showcase-media__badge-label">
                                                        Service
                                                    </span>
                                                </div>

                                            </div>

                                        </div>

                                        {/* CONTENT SIDE */}
                                        <div className="col-lg-7">

                                            <div className="showcase-content">

                                                <div className="showcase-content__head">

                                                    <span className="showcase-content__icon">
                                                        <HeadIcon />
                                                    </span>

                                                    <div>
                                                        <span className="showcase-content__eyebrow">
                                                            Service {service.number}
                                                        </span>
                                                        <h2>{service.title}</h2>
                                                    </div>

                                                </div>

                                                <h3 className="showcase-content__subtitle">
                                                    {service.subtitle}
                                                </h3>

                                                <p className="showcase-content__desc">
                                                    {service.description}
                                                </p>

                                                <div className="row g-4 mb-4">

                                                    {/* Panel A — always the checklist */}
                                                    <div className={secondarySection ? "col-md-6" : "col-12"}>

                                                        <div className="showcase-panel">

                                                            <div className="showcase-panel__head showcase-panel__head--primary">
                                                                <span className="showcase-panel__icon">
                                                                    {
                                                                        (() => {
                                                                            const SIcon = sectionTypeIcon[primarySection.type] || FiClipboard;
                                                                            return <SIcon />;
                                                                        })()
                                                                    }
                                                                </span>
                                                                <h4>{primarySection.heading}</h4>
                                                            </div>

                                                            <span className="showcase-panel__divider" />

                                                            <SectionBody section={primarySection} />

                                                        </div>

                                                    </div>

                                                    {/* Panel B — second section, if present */}
                                                    {
                                                        secondarySection &&
                                                        <div className="col-md-6">

                                                            <div className="showcase-panel">

                                                                <div className="showcase-panel__head showcase-panel__head--accent">
                                                                    <span className="showcase-panel__icon showcase-panel__icon--accent">
                                                                        {
                                                                            (() => {
                                                                                const SIcon = sectionTypeIcon[secondarySection.type] || FiAward;
                                                                                return <SIcon />;
                                                                            })()
                                                                        }
                                                                    </span>
                                                                    <h4>{secondarySection.heading}</h4>
                                                                </div>

                                                                <span className="showcase-panel__divider" />

                                                                <SectionBody section={secondarySection} />

                                                            </div>

                                                        </div>
                                                    }

                                                </div>

                                                {/* Panel C — third section (e.g. Warranty note), shown as a full-width banner */}
                                                {
                                                    tertiarySection &&

                                                    <div className="showcase-banner mb-4">

                                                        <span className="showcase-banner__icon">
                                                            {
                                                                (() => {
                                                                    const SIcon = sectionTypeIcon[tertiarySection.type] || FiInfo;
                                                                    return <SIcon />;
                                                                })()
                                                            }
                                                        </span>

                                                        <div>
                                                            <span className="showcase-banner__heading">
                                                                {tertiarySection.heading}
                                                            </span>
                                                            <SectionBody section={tertiarySection} />
                                                        </div>

                                                    </div>
                                                }

                                                {/* Quick stats — counts derived from the real sections above,
                                                    padded with a fixed closing stat so the strip always reads as 3 */}
                                                {
                                                    (() => {

                                                        const countOf = (s) => s.items?.length ?? s.rows?.length ?? null;

                                                        const stats = [primarySection, secondarySection, tertiarySection]
                                                            .filter(Boolean)
                                                            .map(s => ({
                                                                value: s.type === "note" ? s.text : String(countOf(s)).padStart(2, "0"),
                                                                label: s.heading,
                                                            }));

                                                        if (stats.length < 3) {
                                                            stats.push({ value: "100%", label: "Custom Engineered", accent: true });
                                                        }

                                                        return (
                                                            <div className="row g-3 showcase-stats">
                                                                {
                                                                    stats.map(stat => (
                                                                        <div className="col-4" key={stat.label}>
                                                                            <div className={`showcase-stats__box ${stat.accent ? "showcase-stats__box--accent" : ""}`}>
                                                                                <strong>{stat.value}</strong>
                                                                                <span>{stat.label}</span>
                                                                            </div>
                                                                        </div>
                                                                    ))
                                                                }
                                                            </div>
                                                        );

                                                    })()
                                                }

                                            </div>

                                        </div>

                                    </div>

                                );

                            })
                        }

                    </div>

                </section>


{/*=========================================
PROJECT EXECUTION PROCESS
==========================================*/}

<section className="keew-process-flow">

    <div className="container">

        <div className="section-heading text-center">

            <span className="section-tag">
                Process Section
            </span>

            <h2>

                How We Execute

                <span> Projects</span>

            </h2>

        </div>

        <div className="process-flow-grid">

            <div className="process-step-card">

                <span>01</span>

                <h3>Requirement Analysis</h3>

            </div>

            <div className="process-step-card">

                <span>02</span>

                <h3>Engineering & Design</h3>

            </div>

            <div className="process-step-card">

                <span>03</span>

                <h3>Manufacturing</h3>

            </div>

            <div className="process-step-card">

                <span>04</span>

                <h3>Quality Testing</h3>

            </div>

            <div className="process-step-card">

                <span>05</span>

                <h3>Installation</h3>

            </div>

            <div className="process-step-card">

                <span>06</span>

                <h3>Commissioning</h3>

            </div>

            <div className="process-step-card process-last">

                <span>07</span>

                <h3>Ongoing Support</h3>

            </div>

        </div>

    </div>

</section>


      <section className="about-cta">

          <Image
            src={ctaBg}
            alt="Industrial Engineering"
            fill
            className="about-cta-bg"
          />

          <div className="about-cta-overlay"></div>

          <div className="container">

            <div className="about-cta-content">

              <span className="section-tag">
                Ready To Start?
              </span>

              <h2>
                Let's Build Smarter Industrial Systems Together
              </h2>

              <p>
                Contact our engineering team to discuss your project requirements.
              </p>

              <div className="about-cta-btns">

                <Link
                  href="/contact-us"
                  className="btn btn-primary"
                >
                  Request a Quote
                  <FiArrowUpRight />
                </Link>

                <Link
                  href="/contact-us"
                  className="btn btn-outline-light"
                >
                  <FiPhoneCall />
                  Contact Us
                </Link>

              </div>

            </div>

          </div>

        </section>
        <GallerySection />
            </main>

            <Footer />
        </>
    );
}