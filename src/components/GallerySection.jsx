"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCamera,
  FiGrid,
  FiMonitor,
  FiTool,
  FiZap,
} from "react-icons/fi";

import galleryOne from "@/assets/images/gallery-1.jpg";
import galleryTwo from "@/assets/images/gallery-2.jpg";
import galleryThree from "@/assets/images/gallery-3.jpg";
import galleryFour from "@/assets/images/gallery-4.jpg";
import galleryFive from "@/assets/images/gallery-5.jpg";
import gallerySix from "@/assets/images/gallery-6.jpg";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const galleryItems = [
  {
    image: galleryOne,
    category: "Electrical Panels",
    title: "LT Panel Manufacturing",
    description:
      "High-quality type-tested panels engineered for safety and performance.",
  },
  {
    image: galleryTwo,
    category: "Industrial Automation",
    title: "PLC & SCADA Integration",
    description:
      "Smart automation systems designed for efficient industrial operations.",
  },
  {
    image: galleryThree,
    category: "VFD Solutions",
    title: "Drive Panel Assembly",
    description:
      "Precision-built VFD panels for reliable motor control systems.",
  },
  {
    image: galleryFour,
    category: "Turnkey EPC",
    title: "Substation Installation",
    description:
      "End-to-end electrical infrastructure and project execution.",
  },
  {
    image: galleryFive,
    category: "Control Systems",
    title: "Smart MCC Solutions",
    description:
      "Advanced motor control centres for modern industrial facilities.",
  },
  {
    image: gallerySix,
    category: "Engineering Support",
    title: "Testing & Commissioning",
    description:
      "Detailed testing and quality assurance before final handover.",
  },
  
];

const galleryCategories = [
  { icon: <FiGrid />, label: "Electrical Panels" },
  { icon: <FiTool />, label: "Industrial Automation" },
  { icon: <FiMonitor />, label: "PLC & SCADA Systems" },
  { icon: <FiZap />, label: "Turnkey Projects" },
];

export default function GallerySection() {
  const swiperRef = useRef(null);

  return (
    <section className="gallery-section">
      <div className="gallery-grid-bg"></div>
      <div className="gallery-circle gallery-circle-one"></div>
      <div className="gallery-circle gallery-circle-two"></div>

      <div className="container position-relative">
        <div className="gallery-top-row">
          <div className="gallery-heading">
            <span className="gallery-tag">
              <FiCamera />
              Our Work Gallery
            </span>

            <h2>
              Engineering Solutions, <span>Built With Precision</span>
            </h2>

            <p>
              Explore our electrical panel manufacturing, industrial
              automation, and turnkey project execution work.
            </p>
          </div>

          <div className="gallery-categories">
            {galleryCategories.map((item) => (
              <div className="gallery-category-item" key={item.label}>
                <span>{item.icon}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="gallery-slider-wrap">
          <button
            className="gallery-nav-btn gallery-prev-btn"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous gallery image"
          >
            <FiArrowLeft />
          </button>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={1.25}
            centeredSlides
            loop
            speed={700}
            spaceBetween={18}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: ".gallery-custom-pagination",
            }}
            breakpoints={{
              576: {
                slidesPerView: 1.55,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2.15,
                spaceBetween: 22,
              },
              992: {
                slidesPerView: 2.65,
                spaceBetween: 25,
              },
              1200: {
                slidesPerView: 3.15,
                spaceBetween: 28,
              },
            }}
            className="gallery-swiper"
          >
            {galleryItems.map((item) => (
              <SwiperSlide key={item.title}>
                <article className="gallery-slide-card">
                  <div className="gallery-image-wrap">
                    <Image
                      src={item.image}
                      alt={item.title}
                      className="gallery-image"
                    />
                    <div className="gallery-image-overlay"></div>
                  </div>

                  <div className="gallery-card-content">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <Link href="/projects" aria-label={`View ${item.title}`}>
                      <FiArrowUpRight />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className="gallery-nav-btn gallery-next-btn"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next gallery image"
          >
            <FiArrowRight />
          </button>
        </div>

        <div className="gallery-bottom-row">
          <div className="gallery-custom-pagination"></div>

          <Link href="/projects" className="gallery-view-btn">
            <FiGrid />
            View More Projects
            <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}