import Link from "next/link";
import {
  FiArrowUpRight,
  FiMessageCircle,
  FiZap,
  FiCheckCircle,
} from "react-icons/fi";

export default function ContactCTA() {
  return (
    <section className="contact-cta-section">
      <div className="contact-cta-bg"></div>
      <div className="contact-cta-overlay"></div>
      <div className="contact-cta-grid"></div>

      <div className="contact-cta-orbit contact-cta-orbit-one"></div>
      <div className="contact-cta-orbit contact-cta-orbit-two"></div>

      <div className="container position-relative">
        <div className="contact-cta-inner">
          <div className="contact-cta-content">
            <span className="contact-cta-tag">
              <FiZap />
              Let&apos;s Build Better Systems
            </span>

            <h2>
              Ready to Modernize Your <span>Electrical & Automation</span>{" "}
              Infrastructure?
            </h2>

            <p>
              Partner with KEEW Control to build safer, smarter, and more
              efficient industrial systems.
            </p>

            <div className="contact-cta-points">
              <div>
                <FiCheckCircle />
                <span>End-to-End Engineering Solutions</span>
              </div>

              <div>
                <FiCheckCircle />
                <span>Expert Technical Support</span>
              </div>

              <div>
                <FiCheckCircle />
                <span>Pan India Project Execution</span>
              </div>
            </div>

            <div className="contact-cta-actions">
              <Link
                href="/contact-us"
                className="btn btn-primary contact-cta-primary-btn"
              >
                Request a Quote <FiArrowUpRight />
              </Link>

              <Link
                href="/contact-us"
                className="btn contact-cta-secondary-btn"
              >
                <FiMessageCircle /> Talk to an Expert
              </Link>
            </div>
          </div>

          <div className="contact-cta-side-card">
            <div className="cta-side-icon">
              <FiZap />
            </div>

            <span className="cta-side-small-title">Engineering Support</span>

            <strong>
              Smarter Systems.
              <br />
              Stronger Operations.
            </strong>

            <div className="cta-side-line"></div>

            <p>
              From first consultation to complete commissioning, our experts
              are ready to support your project.
            </p>

            <Link href="/contact-us" className="cta-side-link">
              Start Your Project <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      <div className="contact-cta-bottom-line"></div>
    </section>
  );
}