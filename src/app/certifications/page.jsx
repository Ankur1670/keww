import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Certifications & Approvals | ISO 9001:2015 Certified Electrical Engineering Company | KEEW Control",
    description:
        "Explore KEEW Control's certifications, approvals, quality standards, and compliance credentials including ISO 9001:2015, TTA Approval, IEC 61439 compliance, and government contracting expertise.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiPhoneCall,
    FiDownload,
    FiCheck,
    FiX,
    FiAward,
    FiShield,
    FiCheckCircle,
    FiEdit3,
    FiTool,
    FiLayers,
    FiActivity,
    FiTruck,
    FiZap,
    FiSettings,
    FiClipboard,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import certIntro from "@/assets/images/about-panel.jpg";
import certImg1 from "@/assets/images/gallery-1.jpg";
import certImg2 from "@/assets/images/gallery-2.jpg";
import GallerySection from "@/components/GallerySection";

/*=========================================
CERTIFICATION OVERVIEW — DATA
=========================================*/

const certOverview = [
    { name: "ISO 9001:2015", desc: "Quality Management System" },
    { name: "TTA Approved Partner", desc: "Type Tested Assemblies" },
    { name: "IEC 61439 Compliance", desc: "LV Switchgear Standards" },
    { name: "A-Class Government Contractor", desc: "Approved Government Execution Capability" },
    { name: "Established Since 1987", desc: "38+ Years of Engineering Excellence" },
];

/*=========================================
QUALITY ASSURANCE STAGES — DATA
=========================================*/

const qaStages = [
    { icon: FiEdit3, title: "Engineering", desc: "Design verification and review." },
    { icon: FiTool, title: "Manufacturing", desc: "Controlled fabrication processes." },
    { icon: FiLayers, title: "Assembly", desc: "Certified assembly procedures." },
    { icon: FiActivity, title: "Testing", desc: "Multi-stage inspections and validation." },
    { icon: FiTruck, title: "Dispatch", desc: "Final quality approval before delivery." },
];

/*=========================================
TESTING INFRASTRUCTURE — DATA
=========================================*/

const testingCapabilities = [
    { icon: FiZap, label: "Insulation Resistance Testing" },
    { icon: FiActivity, label: "Continuity Testing" },
    { icon: FiCheckCircle, label: "Functional Testing" },
    { icon: FiSettings, label: "Control Logic Verification" },
    { icon: FiShield, label: "Protection System Testing" },
    { icon: FiClipboard, label: "Routine Factory Testing" },
];

/*=========================================
WHY CERTIFICATION MATTERS — DATA
=========================================*/

const comparisonRows = [
    { without: "Quality Uncertainty", withKeew: "Proven Quality Systems" },
    { without: "Higher Risk", withKeew: "Reduced Operational Risk" },
    { without: "Limited Traceability", withKeew: "Full Documentation" },
    { without: "Compliance Concerns", withKeew: "Standards-Based Solutions" },
    { without: "Performance Doubts", withKeew: "Validated Designs" },
];

export default function CertificationsPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Certifications & Approvals"
                    currentPage="Certifications"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
INTRODUCTION
==========================================*/}

                <section className="cert-intro-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-6">

                                <div className="cert-intro-content">

                                    <span className="section-tag">
                                        Introduction
                                    </span>

                                    <h2>
                                        Engineering Confidence Through <span>Certified Excellence</span>
                                    </h2>

                                    <p>
                                        At KEEW Control, quality is not a promise—it is a system built into every process, every design, and every project we execute.
                                    </p>

                                    <p>
                                        Our certifications, approvals, and quality practices demonstrate our commitment to safety, reliability, compliance, and engineering excellence.
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="cert-intro-image">

                                    <Image
                                        src={certIntro}
                                        alt="Certifications & Approvals"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
CERTIFICATION OVERVIEW
==========================================*/}

                <section className="cert-overview-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Certification Overview
                            </span>

                            <h2>
                                Quality Standards <span>You Can Trust</span>
                            </h2>

                        </div>

                        <div className="cert-table">

                            <div className="cert-table__head">
                                <span>Certification / Approval</span>
                                <span>Description</span>
                            </div>

                            {
                                certOverview.map((row) => (
                                    <div className="cert-table__row" key={row.name}>
                                        <span className="cert-table__name">
                                            <FiAward />
                                            {row.name}
                                        </span>
                                        <span className="cert-table__desc">
                                            {row.desc}
                                        </span>
                                    </div>
                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
ISO SECTION
==========================================*/}

                <section className="cert-block-sec">

                    <div className="container">

                        <div className="row align-items-center cert-block">

                            <div className="col-lg-5">

                                <div className="cert-block-media">
                                    <Image src={certImg1} alt="ISO 9001:2015 Certified" />
                                    <span className="cert-block-media__badge">
                                        <FiAward /> ISO 9001:2015
                                    </span>
                                </div>

                            </div>

                            <div className="col-lg-7">

                                <div className="cert-block-content">

                                    <h3>ISO 9001:2015 Certified</h3>
                                    <h4>Consistent Quality Across Every Project</h4>

                                    <p>
                                        Our ISO-certified quality management system ensures:
                                    </p>

                                    <div className="row g-4">

                                        <div className="col-md-6">

                                            <div className="cert-panel">

                                                <ul className="cert-list">
                                                    {
                                                        [
                                                            "Standardized Processes",
                                                            "Continuous Improvement",
                                                            "Customer Satisfaction",
                                                            "Traceability",
                                                            "Quality Assurance",
                                                            "Risk-Based Management",
                                                        ].map(item => (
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

                                            <div className="cert-panel cert-panel--accent">

                                                <h5>Benefits For Clients</h5>

                                                <ul className="cert-list cert-list--accent">
                                                    {
                                                        [
                                                            "Reliable Deliverables",
                                                            "Controlled Processes",
                                                            "Reduced Project Risks",
                                                            "Improved Service Quality",
                                                        ].map(item => (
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

                    </div>

                </section>

                {/*=========================================
TTA APPROVAL SECTION
==========================================*/}

                <section className="cert-block-sec cert-block-sec--alt">

                    <div className="container">

                        <div className="row align-items-center cert-block flex-lg-row-reverse">

                            <div className="col-lg-5">

                                <div className="cert-block-media">
                                    <Image src={certImg2} alt="TTA Approved Partner" />
                                    <span className="cert-block-media__badge">
                                        <FiShield /> TTA Approved
                                    </span>
                                </div>

                            </div>

                            <div className="col-lg-7">

                                <div className="cert-block-content">

                                    <h3>TTA Approved Partner</h3>
                                    <h4>Type Tested Assemblies According To IEC 61439</h4>

                                    <p>
                                        KEEW Control is a TTA Approved Partner, delivering low-voltage switchgear assemblies tested and validated to international standards.
                                    </p>

                                    <p>
                                        TTA certification confirms that panel designs have undergone rigorous testing to verify:
                                    </p>

                                    <div className="cert-panel mb-4">

                                        <ul className="cert-list cert-list--grid">
                                            {
                                                [
                                                    "Thermal Performance",
                                                    "Short Circuit Withstand Capacity",
                                                    "Protection Effectiveness",
                                                    "Mechanical Strength",
                                                    "Electrical Reliability",
                                                ].map(item => (
                                                    <li key={item}>
                                                        <FiCheck />
                                                        {item}
                                                    </li>
                                                ))
                                            }
                                        </ul>

                                    </div>

                                    <div className="cert-note">

                                        <span className="cert-note__label">Why It Matters</span>

                                        <p>Most panel manufacturers provide routine-tested panels.</p>
                                        <p>Few can offer independently validated Type Tested Assemblies.</p>
                                        <p>This means greater confidence, higher safety, and reduced operational risk.</p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
IEC COMPLIANCE
==========================================*/}

                <section className="cert-block-sec">

                    <div className="container">

                        <div className="row align-items-center cert-block">

                            <div className="col-lg-5">

                                <div className="cert-block-media">
                                    <Image src={certIntro} alt="IEC 61439 Compliant Designs" />
                                    <span className="cert-block-media__badge">
                                        <FiCheckCircle /> IEC 61439
                                    </span>
                                </div>

                            </div>

                            <div className="col-lg-7">

                                <div className="cert-block-content">

                                    <h3>IEC 61439 Compliant Designs</h3>

                                    <p>
                                        Our electrical panels are engineered according to internationally accepted standards.
                                    </p>

                                    <div className="cert-panel">

                                        <h5>Compliance Areas</h5>

                                        <ul className="cert-list cert-list--grid">
                                            {
                                                [
                                                    "Electrical Safety",
                                                    "Design Verification",
                                                    "Thermal Management",
                                                    "Fault Withstand Performance",
                                                    "Protection Coordination",
                                                    "Operational Reliability",
                                                ].map(item => (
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

                </section>

                {/*=========================================
QUALITY ASSURANCE
==========================================*/}

                <section className="qa-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Quality Assurance
                            </span>

                            <h2>
                                Quality Built Into <span>Every Stage</span>
                            </h2>

                        </div>

                        <div className="qa-track">

                            {
                                qaStages.map((stage, i) => {

                                    const Icon = stage.icon;

                                    return (

                                        <div className="qa-step" key={stage.title}>

                                            <div className="qa-step__circle">
                                                <Icon />
                                                <span className="qa-step__num">{i + 1}</span>
                                            </div>

                                            <h5>{stage.title}</h5>

                                            <p>{stage.desc}</p>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
TESTING INFRASTRUCTURE
==========================================*/}

                <section className="testing-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Testing Infrastructure
                            </span>

                            <h2>
                                Advanced Testing <span>Capabilities</span>
                            </h2>

                            <p className="testing-sec__intro">
                                Our in-house testing procedures include:
                            </p>

                        </div>

                        <div className="row g-4">

                            {
                                testingCapabilities.map((cap) => {

                                    const Icon = cap.icon;

                                    return (

                                        <div className="col-lg-4 col-md-6" key={cap.label}>

                                            <div className="testing-card">

                                                <span className="testing-card__icon">
                                                    <Icon />
                                                </span>

                                                <span className="testing-card__label">
                                                    {cap.label}
                                                </span>

                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
WHY CERTIFICATION MATTERS
==========================================*/}

                <section className="comparison-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Why Certification Matters
                            </span>

                            <h2>
                                The Value <span>For Your Business</span>
                            </h2>

                        </div>

                        <div className="comparison-table">

                            <div className="comparison-table__head">
                                <span className="comparison-table__head-without">
                                    Without Certification
                                </span>
                                <span className="comparison-table__head-with">
                                    With KEEW Control
                                </span>
                            </div>

                            {
                                comparisonRows.map((row) => (
                                    <div className="comparison-table__row" key={row.without}>

                                        <span className="comparison-table__without">
                                            <FiX />
                                            {row.without}
                                        </span>

                                        <span className="comparison-table__with">
                                            <FiCheck />
                                            {row.withKeew}
                                        </span>

                                    </div>
                                ))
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
                                Build With Confidence
                            </h2>

                            <p>
                                Partner with a certified engineering company trusted by industries across India.
                            </p>

                            <div className="about-cta-btns">

                                <Link
                                    href="/contact-us"
                                    className="btn btn-primary"
                                >
                                    Download Certifications
                                    <FiDownload />
                                </Link>

                                <Link
                                    href="/contact-us"
                                    className="btn btn-outline-light"
                                >
                                    <FiPhoneCall />
                                    Talk To Our Experts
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