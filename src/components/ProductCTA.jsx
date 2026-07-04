import Link from "next/link";
import Image from "next/image";
import {
  FiArrowUpRight,
  FiDownload,
} from "react-icons/fi";

import ctaBg from "@/assets/images/cta-bg.jpg";

export default function ProductCTA() {
  return (
    <section className="product-cta">

      <Image
        src={ctaBg}
        alt="Product CTA"
        fill
        priority
        className="product-cta-bg"
      />

      <div className="product-cta-overlay"></div>

      <div className="container">

        <div className="product-cta-content">

          <span className="section-tag">
            Need a Custom Solution?
          </span>

          <h2>
            Need a Custom Solution?
          </h2>

          <p>
            Speak with our engineering team to design the right electrical and automation system for your facility.
          </p>

          <div className="product-cta-buttons">

            <Link
              href="/contact-us"
              className="btn btn-primary"
            >
              Request Product Consultation
              <FiArrowUpRight />
            </Link>

            <Link
              href="#"
              className="btn btn-outline-light"
            >
              <FiDownload />
              Download Product Catalogue
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}