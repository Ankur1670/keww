import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Contact KEEW Control | Electrical & Automation Experts",
    description:
        "Contact KEEW Control for industrial automation, electrical panel manufacturing, EPC projects, PLC, SCADA, VFD repair services, and engineering consultation across India.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiPhoneCall,
    FiMapPin,
    FiMail,
    FiCheck,
    FiAward,
    FiTool,
    FiCheckCircle,
    FiShield,
    FiGlobe,
    FiBriefcase,
    FiHeadphones,
    FiUsers,
    FiClipboard,
    FiCpu,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import GallerySection from "@/components/GallerySection";
import ContactForm from "@/components/ContactForm";

/*=========================================
WHY CONTACT KEEW CONTROL — DATA
=========================================*/

const whyContact = [
    { icon: FiAward, title: "38+ Years Experience", desc: "Serving industries across India." },
    { icon: FiTool, title: "In-House Manufacturing", desc: "Design, engineering, and production under one roof." },
    { icon: FiCheckCircle, title: "Certified Quality", desc: "ISO 9001:2015 Certified." },
    { icon: FiShield, title: "TTA Approved Partner", desc: "IEC 61439 compliant solutions." },
    { icon: FiGlobe, title: "Pan India Execution", desc: "Projects delivered nationwide." },
];

/*=========================================
SERVICE COVERAGE — DATA
=========================================*/

const keySectors = [
    "Paper & Pulp",
    "Food Processing",
    "Pharmaceutical",
    "Chemical",
    "Textile",
    "Packaging",
    "Steel",
    "Infrastructure",
    "Hospitality",
    "Government Projects",
];

/*=========================================
QUICK CONTACT CARDS — DATA
=========================================*/

const quickContacts = [
    { icon: FiBriefcase, title: "Sales Inquiry", desc: "For quotations and project discussions." },
    { icon: FiHeadphones, title: "Technical Support", desc: "For troubleshooting and service assistance." },
    { icon: FiUsers, title: "Careers", desc: "For employment opportunities." },
    { icon: FiClipboard, title: "Vendor Registration", desc: "For supplier and procurement partnerships." },
];

/*=========================================
TRUST INDICATORS — DATA
=========================================*/

const trustRows = [
    { icon: FiAward, strength: "Experience", value: "38+ Years" },
    { icon: FiCheckCircle, strength: "Certification", value: "ISO 9001:2015" },
    { icon: FiShield, strength: "Approval", value: "TTA Approved Partner" },
    { icon: FiClipboard, strength: "Contractor Grade", value: "A-Class Government Contractor" },
    { icon: FiGlobe, strength: "Support", value: "Pan India" },
    { icon: FiCpu, strength: "Expertise", value: "Automation + Electrical + EPC" },
];

const mapEmbedSrc =
    "https://www.google.com/maps?q=6th+Km+Stone,+Jaitpur+More,+Bazpur+Road,+Kashipur,+Uttarakhand+244713&output=embed";

export default function ContactPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Contact KEEW Control"
                    currentPage="Contact Us"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
HERO
==========================================*/}

                <section className="contact-hero-sec">

                    <div className="container">

                        <div className="contact-hero-content">

                            <span className="section-tag">Let's Talk</span>

                            <h2>Let&apos;s Build Smarter <span>Industrial Systems Together</span></h2>

                            <p>
                                Whether you&apos;re planning a new project, upgrading existing infrastructure, seeking automation solutions, or looking for technical support, our team is ready to assist.
                            </p>

                        </div>

                    </div>

                </section>

                {/*=========================================
CONTACT INFORMATION
==========================================*/}

                <section className="contact-info-sec">

                    <div className="container">

                        <div className="row g-4">

                            <div className="col-lg-3 col-md-6">

                                <div className="contact-info-card">

                                    <span className="contact-info-card__icon">
                                        <FiMapPin />
                                    </span>

                                    <h4>Head Office &amp; Manufacturing Facility</h4>

                                    <p>
                                        KEEW CONTROL<br />
                                        6th Km Stone, Jaitpur More<br />
                                        Bazpur Road, Kashipur – 244713<br />
                                        Uttarakhand, India
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-3 col-md-6">

                                <div className="contact-info-card">

                                    <span className="contact-info-card__icon">
                                        <FiPhoneCall />
                                    </span>

                                    <h4>Sales &amp; Projects</h4>

                                    <a href="tel:+918868890004" className="contact-info-card__phone">
                                        +91 88688 90004
                                    </a>

                                    <ul>
                                        {
                                            [
                                                "New Projects",
                                                "Quotations",
                                                "Product Inquiries",
                                                "EPC Projects",
                                                "Automation Solutions",
                                            ].map(item => (
                                                <li key={item}><FiCheck />{item}</li>
                                            ))
                                        }
                                    </ul>

                                </div>

                            </div>

                            <div className="col-lg-3 col-md-6">

                                <div className="contact-info-card">

                                    <span className="contact-info-card__icon">
                                        <FiHeadphones />
                                    </span>

                                    <h4>Technical Support</h4>

                                    <a href="tel:+917248410002" className="contact-info-card__phone">
                                        +91 72484 10002
                                    </a>

                                    <ul>
                                        {
                                            [
                                                "Breakdown Support",
                                                "VFD Repairs",
                                                "Troubleshooting",
                                                "AMC Services",
                                                "Commissioning Assistance",
                                            ].map(item => (
                                                <li key={item}><FiCheck />{item}</li>
                                            ))
                                        }
                                    </ul>

                                </div>

                            </div>

                            <div className="col-lg-3 col-md-6">

                                <div className="contact-info-card">

                                    <span className="contact-info-card__icon">
                                        <FiMail />
                                    </span>

                                    <h4>Email</h4>

                                    <a href="mailto:keewcontrol@yahoo.co.in" className="contact-info-card__phone">
                                        keewcontrol@yahoo.co.in
                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
QUICK SERVICE SELECTOR + INQUIRY FORM
==========================================*/}

                <section className="contact-form-sec">

                    <div className="container">

                        <ContactForm />

                    </div>

                </section>

                {/*=========================================
WHY CONTACT KEEW CONTROL
==========================================*/}

                <section className="why-contact-sec">

                    <div className="container">

                        <div className="section-heading text-center">
                            <span className="section-tag">Why Contact KEEW Control?</span>
                            <h2>Trusted Engineering Partner <span>Since 1987</span></h2>
                        </div>

                        <div className="row g-4">

                            {
                                whyContact.map((item) => {

                                    const Icon = item.icon;

                                    return (

                                        <div className="col-lg-4 col-md-6" key={item.title}>

                                            <div className="why-contact-card">

                                                <span className="why-contact-card__icon">
                                                    <Icon />
                                                </span>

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
SERVICE COVERAGE
==========================================*/}

                <section className="coverage-sec">

                    <div className="container">

                        <div className="section-heading text-center">
                            <span className="section-tag">Service Coverage</span>
                            <h2>We Serve Industries <span>Across India</span></h2>
                        </div>

                        <div className="coverage-tags">
                            {
                                keySectors.map(sector => (
                                    <span className="coverage-tag" key={sector}>{sector}</span>
                                ))
                            }
                        </div>

                    </div>

                </section>

                {/*=========================================
GOOGLE MAP
==========================================*/}

                <section className="map-sec">

                    <div className="container">

                        <div className="section-heading text-center">
                            <span className="section-tag">Find Us</span>
                            <h2>Visit Our Facility</h2>
                        </div>

                        <div className="map-frame">
                            <iframe
                                src={mapEmbedSrc}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="KEEW Control Facility Location"
                            />
                        </div>

                    </div>

                </section>

                {/*=========================================
QUICK CONTACT CARDS
==========================================*/}

                <section className="quick-contact-sec">

                    <div className="container">

                        <div className="row g-4">

                            {
                                quickContacts.map((item) => {

                                    const Icon = item.icon;

                                    return (

                                        <div className="col-lg-3 col-md-6" key={item.title}>

                                            <div className="quick-contact-card">

                                                <span className="quick-contact-card__icon">
                                                    <Icon />
                                                </span>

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
TRUST INDICATORS
==========================================*/}

                <section className="trust-indicators-sec">

                    <div className="container">

                        <div className="section-heading text-center">
                            <span className="section-tag">Trust Indicators</span>
                            <h2>Why Businesses Trust <span>KEEW Control</span></h2>
                        </div>

                        <div className="indicators-table">

                            <div className="indicators-table__head">
                                <span>Strength</span>
                                <span>Value</span>
                            </div>

                            {
                                trustRows.map((row) => {

                                    const Icon = row.icon;

                                    return (

                                        <div className="indicators-table__row" key={row.strength}>
                                            <span className="indicators-table__strength">
                                                <Icon />
                                                {row.strength}
                                            </span>
                                            <span className="indicators-table__value">
                                                {row.value}
                                            </span>
                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
FINAL CTA (same visual pattern as other pages,
with the three buttons this page calls for)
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
                                Ready To Power Your Next Project?
                            </h2>

                            <p>
                                Whether you need electrical panels, automation systems, EPC services, VFD repairs, or industrial engineering expertise, KEEW Control is ready to help.
                            </p>

                            <div className="about-cta-btns">

                                <Link href="/contact-us" className="btn btn-primary">
                                    Get A Free Consultation
                                    <FiArrowUpRight />
                                </Link>

                                <Link href="/contact-us" className="btn btn-outline-light">
                                    Request A Quote
                                </Link>

                                <a href="tel:+918868890004" className="btn btn-outline-light">
                                    <FiPhoneCall />
                                    Call Now
                                </a>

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