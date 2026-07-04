import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Industries Served | Industrial Automation & Electrical Solutions | KEEW Control",
    description:
        "KEEW Control provides electrical engineering, industrial automation, PLC, SCADA, and EPC solutions for manufacturing, process industries, energy, infrastructure, government projects, and more.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiPhoneCall,
    FiCheck,
    FiLayers,
    FiCoffee,
    FiActivity,
    FiDroplet,
    FiScissors,
    FiPackage,
    FiHexagon,
    FiSun,
    FiHome,
    FiFlag,
    FiAward,
    FiBriefcase,
} from "react-icons/fi";
import ctaBg from "@/assets/images/cta-bg.jpg";
import industryIntro from "@/assets/images/about-panel.jpg";

import aboutBanner from "@/assets/images/about-banner.jpg";
import GallerySection from "@/components/GallerySection";

/*=========================================
INDUSTRY GRID — DATA
=========================================*/

const industries = [

    {
        icon: FiLayers,
        title: "Paper & Pulp Industry",
        solutions: [
            "MCC Panels",
            "PCC Panels",
            "PLC Systems",
            "Process Automation",
            "VFD Solutions"
        ],
        benefits: [
            "Improved Production Control",
            "Reduced Energy Consumption",
            "Higher Equipment Reliability"
        ]
    },

    {
        icon: FiCoffee,
        title: "Food & Beverage Industry",
        solutions: [
            "PLC Automation",
            "Batch Process Control",
            "Power Distribution",
            "SCADA Monitoring"
        ],
        benefits: [
            "Better Quality Control",
            "Improved Traceability",
            "Reduced Downtime"
        ]
    },

    {
        icon: FiActivity,
        title: "Pharmaceutical Industry",
        solutions: [
            "Clean Power Distribution",
            "Automation Systems",
            "Process Monitoring"
        ],
        benefits: [
            "Regulatory Compliance",
            "Accurate Process Control",
            "Reliable Operations"
        ]
    },

    {
        icon: FiDroplet,
        title: "Chemical Industry",
        solutions: [
            "Hazardous Area Panels",
            "Automation Systems",
            "Monitoring Solutions"
        ],
        benefits: [
            "Enhanced Safety",
            "Operational Efficiency",
            "Process Stability"
        ]
    },

    {
        icon: FiScissors,
        title: "Textile Industry",
        solutions: [
            "Energy Management",
            "VFD Panels",
            "Automation Systems"
        ],
        benefits: [
            "Lower Operating Costs",
            "Higher Productivity"
        ]
    },

    {
        icon: FiPackage,
        title: "Packaging Industry",
        solutions: [
            "Machine Automation",
            "PLC Programming",
            "Industrial Networking"
        ],
        benefits: [
            "Faster Production",
            "Reduced Waste"
        ]
    },

    {
        icon: FiHexagon,
        title: "Steel & Metals Industry",
        solutions: [
            "Heavy-Duty MCC Panels",
            "Power Distribution",
            "Automation Systems"
        ],
        benefits: [
            "High Reliability",
            "Reduced Equipment Failure"
        ]
    },

    {
        icon: FiSun,
        title: "Renewable Energy",
        solutions: [
            "Solar Integration",
            "Power Monitoring",
            "Synchronization Systems"
        ],
        benefits: [
            "Improved Energy Utilization",
            "Reliable Distribution"
        ]
    },

    {
        icon: FiHome,
        title: "Hospitality & Commercial Infrastructure",
        solutions: [
            "Electrical Distribution",
            "Backup Power Systems",
            "Automation Controls"
        ],
        benefits: [
            "Reliable Operations",
            "Energy Optimization"
        ]
    },

    {
        icon: FiFlag,
        title: "Government & Institutional Projects",
        solutions: [
            "Electrical Contracting",
            "EPC Execution",
            "Infrastructure Development"
        ],
        benefits: [
            "Compliance",
            "Long-Term Reliability"
        ]
    }

];

/*=========================================
WHY KEEW — DATA
=========================================*/

const advantages = [
    { requirement: "Reliability", advantage: "38+ Years Experience" },
    { requirement: "Automation Expertise", advantage: "PLC + SCADA + IoT" },
    { requirement: "Manufacturing Capability", advantage: "In-House" },
    { requirement: "Project Execution", advantage: "Turnkey EPC" },
    { requirement: "Compliance", advantage: "ISO & IEC Standards" },
    { requirement: "Support", advantage: "Pan India Service" },
];

/*=========================================
FEATURED CLIENTS — DATA
=========================================*/

const clients = [
    "Century Pulp & Paper",
    "Cheema Papers",
    "Namaste India",
    "Polyplex",
    "Ester Industries",
    "SRF",
    "Club Mahindra",
    "Surya Roshni",
];

export default function IndustriesPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Industries We Serve"
                    currentPage="Industries"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
INDUSTRIES INTRODUCTION
==========================================*/}

                {/*==========================
 INDUSTRIES INTRODUCTION
===========================*/}

                <section className="industries-intro-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-6">

                                <div className="industries-intro-content">

                                    <span className="section-tag">
                                        Introduction
                                    </span>

                                    <h2>

                                        Industries

                                        <span> We Engineer For</span>

                                    </h2>

                                    <p>

                                        Every industry faces unique operational challenges. KEEW Control develops customized engineering solutions designed around specific industry requirements, compliance standards, production goals, and operational environments.

                                    </p>

                                    <p>

                                        Our experience spans manufacturing, process industries, infrastructure, utilities, government projects, and smart industrial facilities.

                                    </p>



                                </div>

                            </div>


                            <div className="col-lg-6">

                                <div className="industries-intro-image">

                                    <Image
                                        src={industryIntro}
                                        alt="Industries"
                                    />

                                </div>

                            </div>

                        </div>



                        <div className="row align-items-center">

                            <div className="col-lg-6">

                                <div className="industries-intro-content">


                                    <div className="industry-list">

                                        <div className="industry-item">
                                            Manufacturing
                                        </div>

                                        <div className="industry-item">
                                            Process Industries
                                        </div>

                                        <div className="industry-item">
                                            Infrastructure
                                        </div>



                                    </div>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="industries-intro-content">


                                    <div className="industry-list">




                                        <div className="industry-item">
                                            Utilities
                                        </div>

                                        <div className="industry-item">
                                            Utilities
                                        </div>

                                        <div className="industry-item">
                                            Smart Industrial Facilities
                                        </div>


                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
INDUSTRY GRID
==========================================*/}

                <section className="industry-grid-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Industry Grid
                            </span>

                            <h2>
                                Engineered Solutions <span>By Industry</span>
                            </h2>

                        </div>

                        <div className="row g-4">

                            {
                                industries.map((industry) => {

                                    const Icon = industry.icon;

                                    return (

                                        <div className="col-12" key={industry.title}>

                                            <div className="industry-card">

                                                <div className="industry-card__media">

                                                    <Image
                                                        src={industryIntro}
                                                        alt={industry.title}
                                                    />

                                                    <span className="industry-card__icon">
                                                        <Icon />
                                                    </span>

                                                </div>

                                                <div className="industry-card__body">

                                                    <h3>{industry.title}</h3>

                                                    <div className="row g-3">

                                                        <div className="col-sm-6">

                                                            <div className="industry-panel">

                                                                <span className="industry-panel__heading industry-panel__heading--primary">
                                                                    Solutions
                                                                </span>

                                                                <ul className="industry-list-check">
                                                                    {
                                                                        industry.solutions.map(item => (
                                                                            <li key={item}>
                                                                                <FiCheck />
                                                                                {item}
                                                                            </li>
                                                                        ))
                                                                    }
                                                                </ul>

                                                            </div>

                                                        </div>

                                                        <div className="col-sm-6">

                                                            <div className="industry-panel">

                                                                <span className="industry-panel__heading industry-panel__heading--accent">
                                                                    Benefits
                                                                </span>

                                                                <ul className="industry-list-check industry-list-check--accent">
                                                                    {
                                                                        industry.benefits.map(item => (
                                                                            <li key={item}>
                                                                                <FiCheck />
                                                                                {item}
                                                                            </li>
                                                                        ))
                                                                    }
                                                                </ul>

                                                            </div>

                                                        </div>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
WHY INDUSTRIES CHOOSE KEEW
==========================================*/}

                <section className="why-keew-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Why KEEW
                            </span>

                            <h2>
                                Why Industries Choose <span>KEEW Control</span>
                            </h2>

                        </div>

                        <div className="advantage-table">

                            <div className="advantage-table__head">
                                <span>Requirement</span>
                                <span>KEEW Advantage</span>
                            </div>

                            {
                                advantages.map((row) => (
                                    <div className="advantage-table__row" key={row.requirement}>
                                        <span className="advantage-table__req">
                                            {row.requirement}
                                        </span>
                                        <span className="advantage-table__val">
                                            <FiAward />
                                            {row.advantage}
                                        </span>
                                    </div>
                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
FEATURED CLIENTS
==========================================*/}

                <section className="featured-clients-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Featured Clients
                            </span>

                            <h2>
                                Trusted By <span>Leading Organizations</span>
                            </h2>

                        </div>

                        <div className="row g-4">

                            {
                                clients.map((client) => (
                                    <div className="col-lg-3 col-md-4 col-6" key={client}>

                                        <div className="client-card">

                                            <span className="client-card__icon">
                                                <FiBriefcase />
                                            </span>

                                            <span className="client-card__name">
                                                {client}
                                            </span>

                                        </div>

                                    </div>
                                ))
                            }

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
                                Industry-Specific Solutions Designed For Your Operations
                            </h2>

                            <p>
                                Talk to our engineering team about your requirements.                            </p>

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