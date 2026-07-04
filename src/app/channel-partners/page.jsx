import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Authorized Channel Partners & Technology Alliances | KEEW Control",
    description:
        "KEEW Control collaborates with leading automation, electrical, and industrial technology brands including Siemens, Schneider Electric, ABB, Mitsubishi, C&S Electric, and more.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiPhoneCall,
    FiCheck,
    FiShield,
    FiCheckCircle,
    FiTruck,
    FiBox,
    FiCpu,
    FiLifeBuoy,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import GallerySection from "@/components/GallerySection";

/*=========================================
AUTOMATION PARTNERS — DATA
=========================================*/

const automationPartners = [
    { name: "Siemens", desc: "Industry-leading automation, PLCs, drives, and industrial control systems." },
    { name: "Schneider Electric", desc: "Energy management, automation, and smart infrastructure technologies." },
    { name: "ABB", desc: "Industrial automation and power distribution solutions." },
    { name: "Mitsubishi Electric", desc: "Advanced automation systems and industrial controls." },
];

/*=========================================
ELECTRICAL INFRASTRUCTURE PARTNERS — DATA
=========================================*/

const electricalPartners = [
    { name: "C&S Electric", desc: "Switchgear and power distribution solutions." },
    { name: "HPL Electric", desc: "Metering and electrical equipment." },
    { name: "LAPP", desc: "Industrial cable solutions." },
    { name: "KEI Industries", desc: "Power and control cable systems." },
    { name: "Havells", desc: "Electrical distribution products." },
];

/*=========================================
PARTNERSHIP ADVANTAGES — DATA
=========================================*/

const advantages = [
    { icon: FiCheckCircle, title: "Proven Components", desc: "Global quality standards." },
    { icon: FiTruck, title: "Faster Project Delivery", desc: "Reliable supply chains." },
    { icon: FiBox, title: "Better Product Availability", desc: "Reduced lead times." },
    { icon: FiCpu, title: "Latest Technologies", desc: "Access to cutting-edge industrial solutions." },
    { icon: FiLifeBuoy, title: "Long-Term Support", desc: "Reliable service and technical assistance." },
];

/*=========================================
SOLUTIONS POWERED BY OUR PARTNERS — DATA
=========================================*/

const solutions = [
    { name: "PLC Systems", tech: ["Siemens", "Schneider", "Mitsubishi"] },
    { name: "SCADA Systems", tech: ["Siemens", "Schneider"] },
    { name: "VFD Solutions", tech: ["ABB", "Siemens", "Schneider"] },
    { name: "Distribution Systems", tech: ["C&S", "HPL"] },
    { name: "Cabling Infrastructure", tech: ["LAPP", "KEI"] },
    { name: "Smart Automation", tech: ["Multiple Partner Technologies"] },
];

export default function ChannelPartnersPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Technology Partners & Strategic Alliances"
                    currentPage="Channel Partners"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
INTRODUCTION — light, centred statement
==========================================*/}

                <section className="partners-intro-sec">

                    <div className="container">

                        <div className="partners-intro-content">

                            <span className="section-tag">
                                Introduction
                            </span>

                            <h2>
                                Partnering With <span>Global Industry Leaders</span>
                            </h2>

                            <p>
                                The quality of any industrial solution depends on the quality of its components.
                            </p>

                            <p>
                                That is why KEEW Control collaborates with trusted global and national brands to deliver reliable, future-ready, and high-performance solutions.
                            </p>

                        </div>

                    </div>

                </section>

                {/*=========================================
FEATURED PARTNERSHIP — spotlight card on a soft
diagonal accent band
==========================================*/}

                <section className="spotlight-sec">

                    <div className="spotlight-sec__band"></div>

                    <div className="container">

                        <div className="spotlight-card">

                            <div className="spotlight-card__top">

                                <span className="spotlight-card__icon">
                                    <FiShield />
                                </span>

                                <div>
                                    <span className="spotlight-card__eyebrow">
                                        Featured Partnership
                                    </span>
                                    <h3>TTA Approved Partner – C&amp;S Electric</h3>
                                </div>

                            </div>

                            <p>
                                KEEW Control is proud to be a TTA Approved Panel Builder associated with C&amp;S Electric. This partnership enables us to deliver:
                            </p>

                            <div className="row g-4">

                                <div className="col-md-6">

                                    <ul className="spotlight-card__list">
                                        {
                                            [
                                                "IEC 61439 Compliant Panels",
                                                "Type Tested Assemblies",
                                                "Intelligent Switchboards",
                                                "Advanced LV Distribution Systems",
                                            ].map(item => (
                                                <li key={item}>
                                                    <FiCheck />
                                                    {item}
                                                </li>
                                            ))
                                        }
                                    </ul>

                                </div>

                                <div className="col-md-6">

                                    <span className="spotlight-card__sub-heading">
                                        Key Benefits
                                    </span>

                                    <ul className="spotlight-card__list spotlight-card__list--accent">
                                        {
                                            [
                                                "International Standards",
                                                "Higher Safety",
                                                "Proven Performance",
                                                "Smart Monitoring Capability",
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

                </section>

                {/*=========================================
AUTOMATION PARTNERS — typographic brand wall
==========================================*/}

                <section className="brand-wall-sec">

                    <div className="container">

                        <div className="brand-wall-sec__head">
                            <span className="section-tag">Automation Partners</span>
                            <h2>Industrial Automation Technologies</h2>
                        </div>

                        <div className="brand-wall">

                            {
                                automationPartners.map((brand) => (
                                    <div className="brand-plate" key={brand.name}>
                                        <h3>{brand.name}</h3>
                                        <span className="brand-plate__rule" />
                                        <p>{brand.desc}</p>
                                    </div>
                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
ELECTRICAL INFRASTRUCTURE PARTNERS — directory rows
==========================================*/}

                <section className="directory-sec">

                    <div className="container">

                        <div className="directory-sec__head">
                            <span className="section-tag">Electrical Infrastructure Partners</span>
                            <h2>Trusted Electrical Brands</h2>
                        </div>

                        <div className="directory-list">

                            {
                                electricalPartners.map((brand) => (
                                    <div className="directory-row" key={brand.name}>
                                        <span className="directory-row__name">{brand.name}</span>
                                        <span className="directory-row__desc">{brand.desc}</span>
                                    </div>
                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
PARTNERSHIP ADVANTAGES — zigzag timeline
==========================================*/}

                <section className="advantage-timeline-sec">

                    <div className="container">

                        <div className="advantage-timeline-sec__head">
                            <span className="section-tag">Partnership Advantages</span>
                            <h2>Why Our Partnerships Matter</h2>
                        </div>

                        <div className="advantage-timeline">

                            {
                                advantages.map((item, i) => {

                                    const Icon = item.icon;
                                    const isRight = i % 2 !== 0;

                                    return (

                                        <div
                                            className={`advantage-timeline__item ${isRight ? "advantage-timeline__item--right" : ""}`}
                                            key={item.title}
                                        >

                                            <div className="advantage-timeline__dot">
                                                <Icon />
                                            </div>

                                            <div className="advantage-timeline__card">
                                                <h4>{item.title}</h4>
                                                <p>{item.desc}</p>
                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
SOLUTIONS POWERED BY OUR PARTNERS — light chip rows
==========================================*/}

                <section className="solutions-chip-sec">

                    <div className="container">

                        <div className="solutions-chip-sec__head">
                            <span className="section-tag">Solutions Powered By Our Partners</span>
                            <h2>One Requirement, The Right Technology</h2>
                        </div>

                        <div className="solutions-chip-list">

                            {
                                solutions.map((sol) => (
                                    <div className="solutions-chip-row" key={sol.name}>

                                        <span className="solutions-chip-row__name">
                                            {sol.name}
                                        </span>

                                        <div className="solutions-chip-row__tags">
                                            {
                                                sol.tech.map(t => (
                                                    <span className="solutions-chip" key={t}>{t}</span>
                                                ))
                                            }
                                        </div>

                                    </div>
                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
WHY KEEW CONTROL — pull quote
==========================================*/}

                <section className="pull-quote-sec">

                    <div className="container">

                        <span className="pull-quote-sec__mark">&rdquo;</span>

                        <span className="section-tag">Why KEEW Control</span>

                        <h2>More Than A Supplier Network</h2>

                        <p className="pull-quote-sec__quote">
                            We don&apos;t simply source products. We integrate proven technologies into engineered solutions tailored to your operational requirements.
                        </p>

                    </div>

                </section>

                {/*=========================================
CTA (same pattern as other pages — unchanged)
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
                                Looking For A Specific Technology Platform?
                            </h2>

                            <p>
                                Our experts can recommend the best solution based on your application.
                            </p>

                            <div className="about-cta-btns">

                                <Link
                                    href="/contact-us"
                                    className="btn btn-primary"
                                >
                                    Discuss Your Requirement
                                    <FiArrowUpRight />
                                </Link>

                                <Link
                                    href="/contact-us"
                                    className="btn btn-outline-light"
                                >
                                    <FiPhoneCall />
                                    Request Technical Consultation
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