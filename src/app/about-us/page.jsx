import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight, FiCheckCircle, FiCpu,
  FiSettings,
  FiZap,
  FiTool,
  FiActivity, FiShield,
  FiAward,
  FiLock,
  FiUsers, FiPhoneCall,
} from "react-icons/fi";
import infrastructureImg from "@/assets/images/infrastructure.jpg";
import qualityImg from "@/assets/images/quality.jpg";
import JourneyTimeline from "@/components/JourneyTimeline";
import companyImg1 from "@/assets/images/company-1.jpg";
import companyImg2 from "@/assets/images/company-2.jpg";
import ctaBg from "@/assets/images/cta-bg.jpg";
export const metadata = {
  title:
    "About KEEW Control | Electrical & Automation Engineering Company Since 1987",
  description:
    "Learn about KEEW Control, a trusted electrical engineering, industrial automation, and EPC solutions company with over 38 years of experience serving industries across India.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

import aboutBanner from "@/assets/images/about-banner.jpg";
import GallerySection from "@/components/GallerySection";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Breadcrumb */}
        <Breadcrumb
          title="About KEEW Control"
          currentPage="About Us"
          backgroundImage={aboutBanner}
        />

        {/* Company Introduction */}

        <section className="company-introduction-section">
          <div className="company-pattern"></div>

          <div className="container">
            <div className="row align-items-center g-5">

              <div className="col-lg-6">

                <span className="section-tag">
                  Company Introduction
                </span>

                <h2>
                  Engineering Excellence <span>Since 1987</span>
                </h2>

                <p>
                  KEEW Control is a leading industrial engineering company
                  specializing in electrical systems, automation solutions,
                  control panel manufacturing, and turnkey project execution.
                </p>

                <p>
                  Founded in Kashipur, Uttarakhand in 1987, we have built a
                  reputation for delivering reliable, efficient, and future-ready
                  industrial solutions that help organizations improve
                  productivity, safety, and operational performance.
                </p>

                <p>
                  With decades of engineering expertise and a commitment to
                  quality, we continue to support industries across India through
                  innovative electrical and automation technologies.
                </p>

                <div className="company-feature-list">

                  <div>
                    <FiCheckCircle />
                    <span>38+ Years of Engineering Excellence</span>
                  </div>

                  <div>
                    <FiCheckCircle />
                    <span>Pan India Industrial Projects</span>
                  </div>

                  <div>
                    <FiCheckCircle />
                    <span>Electrical & Automation Specialists</span>
                  </div>

                  <div>
                    <FiCheckCircle />
                    <span>Complete Turnkey Engineering Solutions</span>
                  </div>

                </div>

                <Link href="/contact-us" className="btn btn-primary mt-4">
                  Contact Our Team <FiArrowUpRight />
                </Link>

              </div>

              <div className="col-lg-6">

                <div className="company-images">

                  <div className="company-main-image">
                    <Image
                      src={companyImg1}
                      alt="KEEW Control"
                    />
                  </div>

                  <div className="company-small-image">
                    <Image
                      src={companyImg2}
                      alt="KEEW Engineers"
                    />
                  </div>

                  <div className="experience-card">

                    <h3>38+</h3>

                    <span>
                      Years of Engineering Excellence
                    </span>

                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>


        {/* Vision & Mission */}

        <section className="vision-mission-section">

          <div className="vision-bg-shape vision-bg-one"></div>
          <div className="vision-bg-shape vision-bg-two"></div>

          <div className="container">

            <div className="section-heading text-center">

              <span className="section-tag">
                Vision & Mission
              </span>

              <h2>
                Driving Industrial Innovation <span>With Purpose</span>
              </h2>

              <p>
                Our commitment to engineering excellence is guided by a clear vision
                and a strong mission focused on innovation, quality, and long-term
                customer success.
              </p>

            </div>

            <div className="row justify-content-center align-items-center mt-5">

              <div className="col-lg-5">

                <div className="vision-card">

                  <div className="vision-icon">
                    👁️
                  </div>

                  <span className="vision-label">
                    Our Vision
                  </span>

                  <h3>Our Vision</h3>

                  <p>
                    To become India's most trusted industrial electrical and
                    automation solutions provider by delivering innovative,
                    reliable, and sustainable engineering solutions.
                  </p>

                </div>

              </div>

              <div className="col-lg-2 d-none d-lg-flex justify-content-center">

                <div className="vision-center-circle">

                  <span>KEEW</span>

                </div>

              </div>

              <div className="col-lg-5">

                <div className="vision-card mission-card">

                  <div className="vision-icon">
                    🎯
                  </div>

                  <span className="vision-label">
                    Our Mission
                  </span>

                  <h3>Our Mission</h3>

                  <p>
                    To empower industries through intelligent engineering,
                    advanced automation, and dependable electrical infrastructure
                    while maintaining the highest standards of quality, safety,
                    and customer satisfaction.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>

        <JourneyTimeline />


        <section className="what-we-do-section">

          <div className="container">

            <div className="section-heading text-center">

              <span className="section-tag">
                What We Do
              </span>

              <h2>
                Comprehensive <span>Industrial Solutions</span>
              </h2>

            </div>

            <div className="row g-4 mt-2">

              <div className="col-lg-4 col-md-6">

                <div className="service-box">

                  <div className="service-icon">
                    <FiSettings />
                  </div>

                  <h3>
                    Electrical Panel Manufacturing
                  </h3>

                  <p>
                    Custom-designed LT and HT panels built to international standards.
                  </p>

                </div>

              </div>

              <div className="col-lg-4 col-md-6">

                <div className="service-box">

                  <div className="service-icon">
                    <FiCpu />
                  </div>

                  <h3>
                    Industrial Automation
                  </h3>

                  <p>
                    PLC, SCADA, HMI, VFD, and Industry 4.0 solutions.
                  </p>

                </div>

              </div>

              <div className="col-lg-4 col-md-6">

                <div className="service-box">

                  <div className="service-icon">
                    <FiZap />
                  </div>

                  <h3>
                    EPC Contracting
                  </h3>

                  <p>
                    Complete project execution from concept to commissioning.
                  </p>

                </div>

              </div>

              <div className="col-lg-6 col-md-6">

                <div className="service-box">

                  <div className="service-icon">
                    <FiTool />
                  </div>

                  <h3>
                    Electrical Services
                  </h3>

                  <p>
                    Installation, testing, commissioning, maintenance, and support.
                  </p>

                </div>

              </div>

              <div className="col-lg-6 col-md-12">

                <div className="service-box">

                  <div className="service-icon">
                    <FiActivity />
                  </div>

                  <h3>
                    VFD Repair Services
                  </h3>

                  <p>
                    Component-level diagnostics and industrial drive repair.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>





        <section className="infrastructure-section">

          <div className="container">

            <div className="row align-items-center g-5">

              <div className="col-lg-5">

                <div className="infrastructure-content">

                  <span className="section-tag">
                    Infrastructure
                  </span>

                  <h2>
                    Built for <span>Precision Engineering</span>
                  </h2>

                  <ul>

                    <li>
                      <FiCheckCircle />
                      CNC Laser Cutting Machines
                    </li>

                    <li>
                      <FiCheckCircle />
                      CNC Sheet Metal Bending Machines
                    </li>

                    <li>
                      <FiCheckCircle />
                      Busbar Processing Equipment
                    </li>

                    <li>
                      <FiCheckCircle />
                      CAD/CAM Engineering Systems
                    </li>

                    <li>
                      <FiCheckCircle />
                      Testing & Inspection Facilities
                    </li>

                    <li>
                      <FiCheckCircle />
                      Electrical Assembly Infrastructure
                    </li>

                  </ul>

                </div>

              </div>

              <div className="col-lg-7">

                <div className="infrastructure-image">

                  <Image
                    src={infrastructureImg}
                    alt="Infrastructure"
                    priority
                  />

                </div>

              </div>

            </div>

          </div>

        </section>


        <section className="quality-section">

          <div className="container">

            <div className="row align-items-center g-5">

              <div className="col-lg-6">

                <div className="quality-image">

                  <Image
                    src={qualityImg}
                    alt="Quality Commitment"
                  />

                </div>

              </div>

              <div className="col-lg-6">

                <div className="quality-content">

                  <span className="section-tag">
                    Quality Commitment
                  </span>

                  <h2>
                    Quality Built Into <span>Every Solution</span>
                  </h2>

                  <p>
                    We follow stringent quality control processes across every stage of manufacturing and project execution.
                  </p>

                  <div className="quality-standards">

                    <h4>Standards</h4>

                    <ul>

                      <li>
                        <FiCheckCircle />
                        ISO 9001:2015
                      </li>

                      <li>
                        <FiCheckCircle />
                        IEC 61439
                      </li>

                      <li>
                        <FiCheckCircle />
                        TTA Approved Designs
                      </li>

                      <li>
                        <FiCheckCircle />
                        Industry Best Practices
                      </li>

                    </ul>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        <section className="core-values-section">

          <div className="container">

            <div className="section-heading text-center">

              <span className="section-tag">
                Core Values
              </span>

              <h2>
                The Principles That <span>Drive Us</span>
              </h2>

            </div>

            <div className="values-grid">

              <div className="value-card large">

                <div className="value-icon">
                  <FiShield />
                </div>

                <h3>Integrity</h3>

                <p>
                  Transparent and ethical business practices.
                </p>

              </div>

              <div className="value-card large">

                <div className="value-icon">
                  <FiAward />
                </div>

                <h3>Quality</h3>

                <p>
                  Consistent focus on reliability and excellence.
                </p>

              </div>

              <div className="value-card">

                <div className="value-icon">
                  <FiCpu />
                </div>

                <h3>Innovation</h3>

                <p>
                  Continuous adoption of emerging technologies.
                </p>

              </div>

              <div className="value-card">

                <div className="value-icon">
                  <FiLock />
                </div>

                <h3>Safety</h3>

                <p>
                  Commitment to safe engineering and operations.
                </p>

              </div>

              <div className="value-card">

                <div className="value-icon">
                  <FiUsers />
                </div>

                <h3>Customer Success</h3>

                <p>
                  Long-term partnerships built on trust and performance.
                </p>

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