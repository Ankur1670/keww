import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Careers at KEEW Control | Join Our Engineering & Automation Team",
    description:
        "Explore career opportunities at KEEW Control. Join a growing team of engineers, automation specialists, project managers, technicians, and industrial professionals.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiUploadCloud,
    FiCpu,
    FiTrendingUp,
    FiUsers,
    FiBookOpen,
    FiCompass,
    FiHeart,
    FiTarget,
    FiFileText,
    FiSearch,
    FiMessageSquare,
    FiCheckCircle,
    FiLogIn,
    FiAward,
    FiZap,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import heroPanel from "@/assets/images/about-panel.jpg";
import lifeImage from "@/assets/images/gallery-1.jpg";
import GallerySection from "@/components/GallerySection";

/*=========================================
WHY JOIN US — DATA
=========================================*/

const whyJoinUs = [
    {
        icon: FiCpu,
        title: "Challenging Projects",
        desc: "Work on industrial automation, electrical infrastructure, EPC projects, and smart manufacturing solutions.",
        featured: true,
    },
    {
        icon: FiBookOpen,
        title: "Learning & Development",
        desc: "Continuous exposure to emerging technologies and industrial systems.",
    },
    {
        icon: FiTrendingUp,
        title: "Career Growth",
        desc: "Structured opportunities for technical and leadership advancement.",
    },
    {
        icon: FiUsers,
        title: "Collaborative Environment",
        desc: "Work alongside experienced engineers and industry professionals.",
    },
];

/*=========================================
LIFE AT KEEW CONTROL — DATA
=========================================*/

const lifeAtKeew = [
    {
        icon: FiCompass,
        title: "Innovation-Driven Culture",
        desc: "We encourage problem-solving, creativity, and continuous improvement.",
    },
    {
        icon: FiHeart,
        title: "Customer-Focused Approach",
        desc: "Every team member contributes to delivering exceptional client value.",
    },
    {
        icon: FiTarget,
        title: "Long-Term Vision",
        desc: "We invest in people, technology, and future growth.",
    },
];

/*=========================================
OPEN POSITIONS — DATA
=========================================*/

const openPositions = [
    {
        code: "EDE",
        title: "Electrical Design Engineer",
        requirements: [
            "Electrical Design Experience",
            "AutoCAD Knowledge",
            "Panel Design Understanding",
        ],
    },
    {
        code: "PSE",
        title: "PLC & SCADA Engineer",
        requirements: [
            "PLC Programming",
            "SCADA Development",
            "Industrial Automation Experience",
        ],
    },
    {
        code: "PJE",
        title: "Project Engineer",
        requirements: [
            "Site Management",
            "Electrical Execution",
            "Coordination Skills",
        ],
    },
    {
        code: "SVE",
        title: "Service Engineer",
        requirements: [
            "Troubleshooting Skills",
            "Commissioning Experience",
            "Customer Support Expertise",
        ],
    },
    {
        code: "PDE",
        title: "Production Engineer",
        requirements: [
            "Panel Manufacturing Experience",
            "Quality Knowledge",
            "Production Planning",
        ],
    },
];

/*=========================================
HIRING PROCESS — DATA
=========================================*/

const hiringProcess = [
    { icon: FiFileText, title: "Application Submission" },
    { icon: FiSearch, title: "Technical Review" },
    { icon: FiMessageSquare, title: "Interview Process" },
    { icon: FiCheckCircle, title: "Final Selection" },
    { icon: FiLogIn, title: "Onboarding" },
];

/*=========================================
EMPLOYEE BENEFITS — DATA
=========================================*/

const benefits = [
    "Competitive Compensation",
    "Professional Development",
    "Technical Training",
    "Career Advancement Opportunities",
    "Exposure To Industry-Leading Technologies",
    "Positive Work Environment",
];

export default function CareersPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Build Your Career With KEEW Control"
                    currentPage="Careers"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
HERO / INTRODUCTION
==========================================*/}

                <section className="careers-hero-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-6">

                                <div className="careers-hero-content">

                                    <span className="section-tag">
                                        Hero Section
                                    </span>

                                    <h2>
                                        Engineering Careers <span>That Make An Impact</span>
                                    </h2>

                                    <p>
                                        At KEEW Control, we believe great projects are built by great people.
                                    </p>

                                    <p>
                                        For over 38 years, our team has been delivering innovative electrical and automation solutions that power industries across India.
                                    </p>

                                    <div className="careers-hero-btns">

                                        <Link href="#open-positions" className="btn btn-primary">
                                            View Open Positions
                                            <FiArrowUpRight />
                                        </Link>

                                    </div>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="careers-hero-image">

                                    <Image
                                        src={heroPanel}
                                        alt="Careers at KEEW Control"
                                    />

                                    <span className="careers-hero-image__tag">
                                        <FiZap />
                                        38+ Years Of Engineering Excellence
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
WHY JOIN US
==========================================*/}

                <section className="why-join-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Why Join Us
                            </span>

                            <h2>
                                A Workplace Built <span>On Growth</span>
                            </h2>

                        </div>

                        <div className="why-join-grid">

                            {
                                whyJoinUs.map((item) => {

                                    const Icon = item.icon;

                                    return (

                                        <div
                                            className={`why-join-card ${item.featured ? "why-join-card--featured" : ""}`}
                                            key={item.title}
                                        >

                                            <span className="why-join-card__icon">
                                                <Icon />
                                            </span>

                                            <h4>{item.title}</h4>

                                            <p className="text-white">{item.desc}</p>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
LIFE AT KEEW CONTROL
==========================================*/}

                <section className="life-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-5">

                                <div className="life-image">

                                    <Image src={lifeImage} alt="Life At KEEW Control" />

                                </div>

                            </div>

                            <div className="col-lg-7">

                                <div className="life-content">

                                    <span className="section-tag">
                                        Life At KEEW Control
                                    </span>

                                    <h2>
                                        What Makes Us <span>Different</span>
                                    </h2>

                                    <div className="life-list">

                                        {
                                            lifeAtKeew.map((item) => {

                                                const Icon = item.icon;

                                                return (

                                                    <div className="life-list__item" key={item.title}>

                                                        <span className="life-list__icon">
                                                            <Icon />
                                                        </span>

                                                        <div>
                                                            <h5>{item.title}</h5>
                                                            <p>{item.desc}</p>
                                                        </div>

                                                    </div>

                                                );

                                            })
                                        }

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
OPEN POSITIONS
==========================================*/}

                <section className="positions-sec" id="open-positions">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Open Positions
                            </span>

                            <h2>
                                Current <span>Opportunities</span>
                            </h2>

                        </div>

                        <div className="positions-list">

                            {
                                openPositions.map((role) => (

                                    <div className="position-row" key={role.code}>

                                        <div className="position-row__code">
                                            {role.code}
                                        </div>

                                        <div className="position-row__body">

                                            <h4>{role.title}</h4>

                                            <span className="position-row__label">
                                                Requirements
                                            </span>

                                            <ul className="position-row__reqs">
                                                {
                                                    role.requirements.map((req) => (
                                                        <li key={req}>{req}</li>
                                                    ))
                                                }
                                            </ul>

                                        </div>

                                        <div className="position-row__action">

                                            <Link href="/contact-us" className="btn btn-outline-primary">
                                                Apply Now
                                                <FiArrowUpRight />
                                            </Link>

                                        </div>

                                    </div>

                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
HIRING PROCESS
==========================================*/}

                <section className="hiring-process-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag text-dark">
                                Hiring Process
                            </span>

                            <h2>
                                How We <span>Recruit</span>
                            </h2>

                        </div>

                        <div className="hiring-process-track">

                            {
                                hiringProcess.map((step, i) => {

                                    const Icon = step.icon;

                                    return (

                                        <div className="hiring-step" key={step.title}>

                                            <span className="hiring-step__num">
                                                Step {i + 1}
                                            </span>

                                            <div className="hiring-step__circle">
                                                <Icon />
                                            </div>

                                            <h5>{step.title}</h5>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
EMPLOYEE BENEFITS
==========================================*/}

                <section className="benefits-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-5">

                                <div className="benefits-heading">

                                    <span className="section-tag">
                                        Employee Benefits
                                    </span>

                                    <h2>
                                        What We <span>Offer</span>
                                    </h2>

                                    <p>
                                        We invest in our people with rewards and opportunities that grow alongside your career.
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-7">

                                <div className="benefits-grid">

                                    {
                                        benefits.map((benefit) => (

                                            <div className="benefit-chip" key={benefit}>
                                                <FiAward />
                                                <span>{benefit}</span>
                                            </div>

                                        ))
                                    }

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
CTA (same pattern as other pages)
==========================================*/}

                <section className="about-cta">

                    <Image
                        src={ctaBg}
                        alt="Careers at KEEW Control"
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
                                Ready to Join Our Team?
                            </h2>

                            <p>
                                Send your resume and become part of our engineering journey.
                            </p>

                            <div className="about-cta-btns">

                                <Link
                                    href="/contact-us"
                                    className="btn btn-primary"
                                >
                                    Apply Now
                                    <FiArrowUpRight />
                                </Link>

                                <Link
                                    href="/contact-us"
                                    className="btn btn-outline-light"
                                >
                                    <FiUploadCloud />
                                    Upload Resume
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