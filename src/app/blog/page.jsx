import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title:
        "Industrial Automation Blog | Electrical Engineering Insights | KEEW Control",
    description:
        "Read expert insights on industrial automation, PLC, SCADA, electrical engineering, Industry 4.0, control panels, VFD systems, and industrial technologies.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import {
    FiArrowUpRight,
    FiCpu,
    FiZap,
    FiActivity,
    FiClipboard,
    FiFileText,
    FiDownload,
    FiMail,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";
import aboutBanner from "@/assets/images/about-banner.jpg";
import introImage from "@/assets/images/about-panel.jpg";
import GallerySection from "@/components/GallerySection";

/*=========================================
FEATURED CATEGORIES — DATA
=========================================*/

const categories = [
    {
        icon: FiCpu,
        title: "Industrial Automation",
        topics: ["PLC Programming", "SCADA Systems", "HMI Design", "Smart Manufacturing"],
    },
    {
        icon: FiZap,
        title: "Electrical Engineering",
        topics: ["Electrical Panel Design", "Power Distribution", "Energy Management", "Protection Systems"],
    },
    {
        icon: FiActivity,
        title: "Industry 4.0",
        topics: ["IIoT", "Predictive Maintenance", "Digital Transformation", "Smart Factories"],
    },
    {
        icon: FiClipboard,
        title: "EPC & Infrastructure",
        topics: ["Project Planning", "Electrical Contracting", "Execution Best Practices"],
    },
];

/*=========================================
FEATURED ARTICLES — DATA
=========================================*/

const articles = [
    {
        title: "What Is PLC Automation And Why Is It Important?",
        excerpt: "Understanding industrial control systems and automation.",
    },
    {
        title: "PCC Vs MCC Panels: What's The Difference?",
        excerpt: "A complete guide for industrial buyers.",
    },
    {
        title: "How SCADA Systems Improve Plant Performance",
        excerpt: "Benefits, implementation, and ROI.",
    },
    {
        title: "Understanding TTA Panels And IEC 61439",
        excerpt: "Why certification matters in industrial projects.",
    },
    {
        title: "Top 10 Ways To Reduce Industrial Energy Costs",
        excerpt: "Practical strategies for manufacturing facilities.",
    },
    {
        title: "Industry 4.0: The Future Of Manufacturing",
        excerpt: "Digital transformation trends shaping modern industry.",
    },
];

/*=========================================
RESOURCE DOWNLOADS — DATA
=========================================*/

const downloads = [
    "Company Profile",
    "Product Catalogue",
    "Technical Datasheets",
    "Project Brochures",
    "Compliance Documents",
];

/*=========================================
CONTENT STRATEGY — DATA
=========================================*/

const contentStrategy = [
    { category: "PLC Automation", focus: "Industrial Automation Keywords" },
    { category: "SCADA", focus: "Monitoring & Control Searches" },
    { category: "VFD Systems", focus: "Energy Efficiency Searches" },
    { category: "Control Panels", focus: "Product-Based Searches" },
    { category: "EPC Projects", focus: "Service-Based Searches" },
    { category: "Industry 4.0", focus: "Emerging Technology Searches" },
];

export default function BlogPage() {

    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Knowledge Hub & Industry Insights"
                    currentPage="Blog"
                    backgroundImage={aboutBanner}
                />

                {/*=========================================
INTRODUCTION
==========================================*/}

                <section className="blog-intro-sec">

                    <div className="container">

                        <div className="row align-items-center gy-5">

                            <div className="col-lg-6">

                                <div className="blog-intro-content">

                                    <span className="section-tag">
                                        Introduction
                                    </span>

                                    <h2>
                                        Expert Perspectives On <span>Industrial Engineering &amp; Automation</span>
                                    </h2>

                                    <p>
                                        Stay informed with practical insights, technical guides, industry trends, and engineering best practices from the experts at KEEW Control.
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="blog-intro-image">

                                    <Image
                                        src={introImage}
                                        alt="Knowledge Hub & Industry Insights"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

                {/*=========================================
FEATURED CATEGORIES
==========================================*/}

                <section className="categories-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Featured Categories
                            </span>

                            <h2>
                                Explore By <span>Topic</span>
                            </h2>

                        </div>

                        <div className="categories-strip">

                            {
                                categories.map((cat, i) => {

                                    const Icon = cat.icon;

                                    return (

                                        <div className="categories-panel" key={cat.title}>

                                            <span className="categories-panel__index">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>

                                            <span className="categories-panel__icon">
                                                <Icon />
                                            </span>

                                            <h4>{cat.title}</h4>

                                            <ul className="categories-panel__topics">
                                                {
                                                    cat.topics.map(topic => (
                                                        <li key={topic}>{topic}</li>
                                                    ))
                                                }
                                            </ul>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
FEATURED ARTICLES — editorial index
==========================================*/}

                <section className="articles-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Featured Articles
                            </span>

                            <h2>
                                From The <span>Knowledge Hub</span>
                            </h2>

                        </div>

                        <div className="articles-index">

                            {
                                articles.map((article, i) => (

                                    <Link
                                        href="/blog"
                                        className="article-row"
                                        key={article.title}
                                    >

                                        <span className="article-row__num">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>

                                        <div className="article-row__text">
                                            <h4>{article.title}</h4>
                                            <p>{article.excerpt}</p>
                                        </div>

                                        <span className="article-row__arrow">
                                            <FiArrowUpRight />
                                        </span>

                                    </Link>

                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
RESOURCE DOWNLOADS
==========================================*/}

                <section className="downloads-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Resource Downloads
                            </span>

                            <h2>
                                Technical <span>Resources</span>
                            </h2>

                        </div>

                        <div className="downloads-grid">

                            {
                                downloads.map((item) => (

                                    <div className="download-card" key={item}>

                                        <span className="download-card__icon">
                                            <FiFileText />
                                        </span>

                                        <span className="download-card__title">
                                            {item}
                                        </span>

                                        <span className="download-card__action">
                                            <FiDownload />
                                        </span>

                                    </div>

                                ))
                            }

                        </div>

                    </div>

                </section>

                {/*=========================================
CONTENT STRATEGY
==========================================*/}

                <section className="strategy-sec">

                    <div className="container">

                        <div className="section-heading text-center">

                            <span className="section-tag">
                                Content Strategy Section
                            </span>

                            <h2>
                                Topics We <span>Regularly Cover</span>
                            </h2>

                        </div>

                        <div className="strategy-table">

                            <div className="strategy-table__head">
                                <span>Category</span>
                                <span>SEO Focus</span>
                            </div>

                            {
                                contentStrategy.map((row) => (

                                    <div className="strategy-table__row" key={row.category}>
                                        <span className="strategy-table__category">
                                            {row.category}
                                        </span>
                                        <span className="strategy-table__focus">
                                            {row.focus}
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
                        alt="Stay Updated With Industry Trends"
                        fill
                        className="about-cta-bg"
                    />

                    <div className="about-cta-overlay"></div>

                    <div className="container">

                        <div className="about-cta-content">

                            <span className="section-tag">
                                <FiMail /> Newsletter
                            </span>

                            <h2>
                                Stay Updated With Industry Trends
                            </h2>

                            <p>
                                Subscribe to receive technical insights, project updates, and engineering resources.
                            </p>

                            <div className="about-cta-btns">

                                <Link
                                    href="/contact-us"
                                    className="btn btn-primary"
                                >
                                    Subscribe Now
                                    <FiArrowUpRight />
                                </Link>

                                <Link
                                    href="/contact-us"
                                    className="btn btn-outline-light"
                                >
                                    <FiDownload />
                                    Download Resources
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