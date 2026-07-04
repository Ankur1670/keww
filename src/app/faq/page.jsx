import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Frequently Asked Questions | Electrical Panels, PLC, SCADA & Automation Solutions | KEEW Control",
    description:
        "Find answers to common questions about electrical panels, PLC automation, SCADA systems, EPC projects, VFD repair services, certifications, and industrial engineering solutions offered by KEEW Control.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { FiArrowUpRight, FiPhoneCall } from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import GallerySection from "@/components/GallerySection";
import FaqAccordion from "@/components/FaqAccordion";

export default function FaqPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Frequently Asked Questions"
                    currentPage="FAQ"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
FAQ
==========================================*/}

                <section className="faq-sec">

                    <div className="container">

                        <div className="faq-sec__head">

                            <span className="section-tag">
                                Everything You Need To Know
                            </span>

                            <h2>
                                Frequently Asked <span>Questions</span>
                            </h2>

                            <p>
                                Answers to the questions we hear most about our panels, automation systems, EPC execution, VFD services, certifications, and support.
                            </p>

                        </div>

                        <FaqAccordion />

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
                                Still Have Questions?
                            </h2>

                            <p>
                                Speak directly with our engineering experts.
                            </p>

                            <div className="about-cta-btns">

                                <Link
                                    href="/contact-us"
                                    className="btn btn-primary"
                                >
                                    Contact Technical Team
                                    <FiArrowUpRight />
                                </Link>

                                <Link
                                    href="/contact-us"
                                    className="btn btn-outline-light"
                                >
                                    <FiPhoneCall />
                                    Request Consultation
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