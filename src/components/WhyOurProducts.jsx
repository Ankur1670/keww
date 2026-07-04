import {
  FiShield,
  FiBox,
  FiAward,
  FiSettings,
  FiCheckCircle,
  FiGlobe,
} from "react-icons/fi";

const features = [
  {
    icon: <FiShield />,
    title: "IEC Compliant Designs",
  },
  {
    icon: <FiBox />,
    title: "Premium Components",
  },
  {
    icon: <FiAward />,
    title: "TTA Approved Architecture",
  },
  {
    icon: <FiSettings />,
    title: "In-House Manufacturing",
  },
  {
    icon: <FiCheckCircle />,
    title: "Advanced Testing",
  },
  {
    icon: <FiGlobe />,
    title: "Pan India Support",
  },
];

export default function WhyOurProducts() {
  return (
    <section className="why-products-section">

      <div className="container">

        <div className="section-heading text-center">

          <span className="section-tag">
            Why Our Products
          </span>

          <h2>
            Built For <span>Performance & Reliability</span>
          </h2>

        </div>

        <div className="row g-4">

          {features.map((item, index) => (

            <div
              className="col-lg-4 col-md-6"
              key={index}
            >

              <div className="why-product-card">

                <div className="why-product-icon">
                  {item.icon}
                </div>

                <h3>
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}