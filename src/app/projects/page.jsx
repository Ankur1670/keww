import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Industrial Projects & Case Studies | Electrical & Automation Solutions | KEEW Control",
    description:
        "Explore KEEW Control's successful industrial automation, electrical engineering, EPC, PLC, SCADA, and panel manufacturing projects across multiple industries.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiPhoneCall,
    FiCheck,
    FiAlertTriangle,
    FiZap,
    FiCpu,
    FiTool,
    FiClipboard,
    FiSearch,
    FiEdit3,
    FiMapPin,
    FiCheckCircle,
    FiHeadphones,
    FiUsers,
    FiShield,
    FiLifeBuoy,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import projectIntro from "@/assets/images/about-panel.jpg";
import case1 from "@/assets/images/gallery-1.jpg";
import case2 from "@/assets/images/gallery-2.jpg";
import GallerySection from "@/components/GallerySection";

/*=========================================
PROJECT STATISTICS — DATA
=========================================*/

const stats = [
    { value: "38+", label: "Years Experience" },
    { value: "100+", label: "Industrial Clients" },
    { value: "1000+", label: "Panels Delivered" },
    { value: "12+", label: "Industries Served" },
    { value: "Pan India", label: "States Covered" },
];

/*=========================================
FEATURED CASE STUDIES — DATA
=========================================*/

const caseStudies = [
    {
        number: "01",
        image: case1,
        title: "Large Paper Manufacturing Plant Automation Upgrade",
        challenge: "Legacy control systems causing downtime and reduced operational visibility.",
        solution: [
            "PLC Modernization",
            "SCADA Development",
            "MCC Upgrades",
            "Industrial Networking",
        ],
        results: [
            "25% Reduction in Downtime",
            "Improved Process Visibility",
            "Enhanced Production Stability",
        ],
    },
    {
        number: "02",
        image: case2,
        title: "Food Processing Plant Power Distribution Project",
        challenge: "Increasing load demand and operational expansion.",
        solution: [
            "PCC Panels",
            "APFC Systems",
            "Electrical Infrastructure Upgrade",
        ],
        results: [
            "Improved Power Quality",
            "Reduced Energy Costs",
            "Reliable Expansion Capability",
        ],
    },
    {
        number: "03",
        image: case1,
        title: "Industrial VFD Retrofit Program",
        challenge: "High energy consumption and inefficient motor operation.",
        solution: [
            "VFD Installation",
            "Automation Integration",
            "Monitoring Systems",
        ],
        results: [
            "Significant Energy Savings",
            "Extended Equipment Life",
            "Reduced Maintenance Costs",
        ],
    },
];

/*=========================================
PROJECT CATEGORIES — DATA
=========================================*/

const categories = [
    {
        icon: FiZap,
        title: "Electrical Infrastructure",
        items: [
            "Power Distribution Systems",
            "Substation Works",
            "Industrial Electrification",
        ],
    },
    {
        icon: FiCpu,
        title: "Industrial Automation",
        items: [
            "PLC Projects",
            "SCADA Systems",
            "Industry 4.0 Integration",
        ],
    },
    {
        icon: FiTool,
        title: "Panel Manufacturing",
        items: [
            "PCC Panels",
            "MCC Panels",
            "APFC Panels",
            "Automation Panels",
        ],
    },
    {
        icon: FiClipboard,
        title: "EPC Projects",
        items: [
            "Turnkey Execution",
            "Government Projects",
            "Industrial Expansion Projects",
        ],
    },
];

/*=========================================
EXECUTION METHODOLOGY — DATA
=========================================*/

const methodology = [
    { icon: FiSearch, title: "Discovery", desc: "Understanding project objectives" },
    { icon: FiEdit3, title: "Engineering", desc: "Design & Planning" },
    { icon: FiTool, title: "Manufacturing", desc: "Panel Production" },
    { icon: FiMapPin, title: "Installation", desc: "On-Site Deployment" },
    { icon: FiCheckCircle, title: "Testing", desc: "Performance Validation" },
    { icon: FiHeadphones, title: "Support", desc: "Ongoing Maintenance" },
];

/*=========================================
WHY CLIENTS TRUST KEEW — DATA
=========================================*/

const trustPoints = [
    {
        icon: FiUsers,
        title: "One Partner",
        desc: "Engineering, manufacturing, automation, installation, and support.",
    },
    {
        icon: FiShield,
        title: "Proven Reliability",
        desc: "Thousands of successfully delivered systems.",
    },
    {
        icon: FiCpu,
        title: "Advanced Technology",
        desc: "PLC, SCADA, IoT, Smart Panels.",
    },
    {
        icon: FiLifeBuoy,
        title: "Long-Term Support",
        desc: "Dedicated post-project assistance.",
    },
];

export default function ProjectsPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Projects & Success Stories"
                    currentPage="Projects"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
INTRODUCTION
==========================================*/}

                <section className="projects-intro-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-6">

                                <div className="projects-intro-content">

                                    <span className="section-tag">
                                        Introduction
                                    </span>

                                    <h2>
                                        Projects &amp; <span>Success Stories</span>
                                    </h2>

                                    <p>
                                        For over three decades, KEEW Control has delivered complex electrical and automation projects across manufacturing, infrastructure, utilities, hospitality, and process industries.
                                    </p>

                                    <p>
                                        Our portfolio demonstrates our ability to engineer, execute, and support mission-critical systems that improve performance and operational efficiency.
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="projects-intro-image">

                                    <Image
                                        src={projectIntro}
                                        alt="Projects & Case Studies"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
PROJECT STATISTICS
==========================================*/}

                <section className="project-stats-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Project Statistics
                            </span>

                            <h2>
                                Proven <span>Project Execution</span>
                            </h2>

                        </div>

                        <div className="row g-4">

                            {
                                stats.map((stat) => (
                                    <div className="col-6 col-md" key={stat.label}>

                                        <div className="stat-card">
                                            <strong>{stat.value}</strong>
                                            <span>{stat.label}</span>
                                        </div>

                                    </div>
                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
FEATURED CASE STUDIES
==========================================*/}

                <section className="case-study-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Featured Case Studies
                            </span>

                            <h2>
                                Real Projects, <span>Real Results</span>
                            </h2>

                        </div>

                        {
                            caseStudies.map((study, index) => {

                                const reversed = index % 2 !== 0;

                                return (

                                    <div
                                        className={`row align-items-center case-study-block ${reversed ? "flex-lg-row-reverse" : ""}`}
                                        key={study.number}
                                    >

                                        <div className="col-lg-5">

                                            <div className="case-study-media">

                                                <Image src={study.image} alt={study.title} />

                                                <span className="case-study-media__badge">
                                                    Case Study {study.number}
                                                </span>

                                            </div>

                                        </div>

                                        <div className="col-lg-7">

                                            <div className="case-study-content">

                                                <h3>{study.title}</h3>

                                                <div className="case-study-challenge">

                                                    <span className="case-study-challenge__icon">
                                                        <FiAlertTriangle />
                                                    </span>

                                                    <div>
                                                        <span className="case-study-challenge__label">
                                                            Challenge
                                                        </span>
                                                        <p>{study.challenge}</p>
                                                    </div>

                                                </div>

                                                <div className="row g-4">

                                                    <div className="col-md-6">

                                                        <div className="case-study-panel">

                                                            <h5>Solution</h5>

                                                            <ul className="case-study-list">
                                                                {
                                                                    study.solution.map(item => (
                                                                        <li key={item}>
                                                                            <FiCheck />
                                                                            {item}
                                                                        </li>
                                                                    ))
                                                                }
                                                            </ul>

                                                        </div>

                                                    </div>

                                                    <div className="col-md-6">

                                                        <div className="case-study-panel case-study-panel--accent">

                                                            <h5>Results</h5>

                                                            <ul className="case-study-list case-study-list--accent">
                                                                {
                                                                    study.results.map(item => (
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

                </section>

                {/*=========================================
PROJECT CATEGORIES
==========================================*/}

                <section className="project-categories-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Project Categories
                            </span>

                            <h2>
                                Where We <span>Deliver</span>
                            </h2>

                        </div>

                        <div className="row g-4">

                            {
                                categories.map((cat) => {

                                    const Icon = cat.icon;

                                    return (

                                        <div className="col-lg-3 col-md-6" key={cat.title}>

                                            <div className="category-card">

                                                <span className="category-card__icon">
                                                    <Icon />
                                                </span>

                                                <h4>{cat.title}</h4>

                                                <ul className="category-card__list">
                                                    {
                                                        cat.items.map(item => (
                                                            <li key={item}>{item}</li>
                                                        ))
                                                    }
                                                </ul>

                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
EXECUTION METHODOLOGY
==========================================*/}

                <section className="methodology-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Our Execution Methodology
                            </span>

                            <h2>
                                From Concept <span>To Commissioning</span>
                            </h2>

                        </div>

                        <div className="methodology-track">

                            {
                                methodology.map((step, i) => {

                                    const Icon = step.icon;

                                    return (

                                        <div className="methodology-step" key={step.title}>

                                            <div className="methodology-step__circle">
                                                <Icon />
                                                <span className="methodology-step__num">{i + 1}</span>
                                            </div>

                                            <h5>{step.title}</h5>

                                            <p>{step.desc}</p>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
WHY CLIENTS TRUST KEEW CONTROL
==========================================*/}

                <section className="trust-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Why Clients Trust Us
                            </span>

                            <h2>
                                Why Clients Trust <span>KEEW Control</span>
                            </h2>

                        </div>

                        <div className="row g-4">

                            {
                                trustPoints.map((point) => {

                                    const Icon = point.icon;

                                    return (

                                        <div className="col-lg-3 col-md-6" key={point.title}>

                                            <div className="trust-card">

                                                <span className="trust-card__icon">
                                                    <Icon />
                                                </span>

                                                <h4>{point.title}</h4>

                                                <p>{point.desc}</p>

                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
CTA (same pattern as other pages)
==========================================*/}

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
                                Ready to Start Your Next Industrial Project?
                            </h2>

                            <p>
                                Partner with KEEW Control for reliable electrical engineering, automation, and EPC execution.
                            </p>

                            <div className="about-cta-btns">

                                <Link
                                    href="/contact-us"
                                    className="btn btn-primary"
                                >
                                    Request Project Consultation
                                    <FiArrowUpRight />
                                </Link>

                                <Link
                                    href="/contact-us"
                                    className="btn btn-outline-light"
                                >
                                    <FiPhoneCall />
                                    Schedule Technical Discussion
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