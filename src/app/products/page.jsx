import Image from "next/image";
import Link from "next/link";
import productIntro from "@/assets/images/product-introduction.jpg";
import ProductCategories from "@/components/ProductCategories";
import ProductComparison from "@/components/ProductComparison";
import WhyOurProducts from "@/components/WhyOurProducts";
import ProductCTA from "@/components/ProductCTA";
import GallerySection from "@/components/GallerySection";

<ProductCategories />
export const metadata = {
    title:
        "Electrical Panels, Automation Systems & Industrial Solutions | KEEW Control",
    description:
        "Explore KEEW Control's range of electrical panels, automation systems, VFD solutions, switchgear assemblies, and industrial engineering products.",
};

import Navbar from "@/components/Header/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";


import aboutBanner from "@/assets/images/about-banner.jpg";

export default function ProductPage() {
    return (
        <>
            <Navbar />

            <main>
                {/* Breadcrumb */}
                <Breadcrumb
                    title="Industrial Electrical & Automation Products"
                    currentPage="Products"
                    backgroundImage={aboutBanner}
                />


                <section className="product-intro-section">

                    <div className="container">

                        <div className="row align-items-center g-5">

                            <div className="col-lg-6">

                                <div className="product-intro-content">

                                    <span className="section-tag">
                                        Introduction
                                    </span>

                                    <h2>
                                        Engineered For <span>Industrial Performance</span>
                                    </h2>

                                    <p>
                                        KEEW Control manufactures and supplies high-performance electrical and automation solutions designed for modern industrial environments.
                                    </p>

                                    <p>
                                        Every product is engineered to deliver reliability, safety, efficiency, and long-term operational value.
                                    </p>

                                </div>

                            </div>

                            <div className="col-lg-6">

                                <div className="product-intro-image">

                                    <Image
                                        src={productIntro}
                                        alt="KEEW Products"
                                        priority
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </section>
                <ProductCategories />
                <ProductComparison />
                <WhyOurProducts />

                <ProductCTA />
                <GallerySection />


            </main>


            <Footer />
        </>
    );
}