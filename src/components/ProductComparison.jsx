import {
  FiCheck,
  FiX,
  FiMinus,
  FiStar,
} from "react-icons/fi";

const comparison = [
  {
    product: "PCC",
    power: "yes",
    automation: "no",
    monitoring: "optional",
  },
  {
    product: "MCC",
    power: "yes",
    automation: "limited",
    monitoring: "optional",
  },
  {
    product: "PLC Panel",
    power: "no",
    automation: "yes",
    monitoring: "yes",
  },
  {
    product: "VFD Panel",
    power: "yes",
    automation: "yes",
    monitoring: "yes",
  },
  {
    product: "iMCC",
    power: "yes",
    automation: "yes",
    monitoring: "advanced",
  },
  {
    product: "SCADA",
    power: "no",
    automation: "yes",
    monitoring: "comprehensive",
  },
];

const renderStatus = (value) => {
  switch (value) {
    case "yes":
      return (
        <span className="status success">
          <FiCheck />
          Yes
        </span>
      );

    case "no":
      return (
        <span className="status danger">
          <FiX />
          No
        </span>
      );

    case "limited":
      return (
        <span className="status warning">
          <FiMinus />
          Limited
        </span>
      );

    case "optional":
      return (
        <span className="badge optional">
          Optional
        </span>
      );

    case "advanced":
      return (
        <span className="badge advanced">
          <FiStar />
          Advanced
        </span>
      );

    case "comprehensive":
      return (
        <span className="badge comprehensive">
          Comprehensive
        </span>
      );

    default:
      return value;
  }
};

export default function ProductComparison() {
  return (
    <section className="comparison-section">

      <div className="container">

        <div className="section-heading text-center">

          <span className="section-tag">
            Product Comparison
          </span>

          <h2>
            Compare Our <span>Engineering Solutions</span>
          </h2>

        </div>

        <div className="comparison-table">

          <div className="comparison-head">

            <div>Product</div>

            <div>Power Distribution</div>

            <div>Automation</div>

            <div>Monitoring</div>

          </div>

          {comparison.map((item) => (

            <div
              className="comparison-row"
              key={item.product}
            >

              <div className="product-name">
                {item.product}
              </div>

              <div>
                {renderStatus(item.power)}
              </div>

              <div>
                {renderStatus(item.automation)}
              </div>

              <div>
                {renderStatus(item.monitoring)}
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}