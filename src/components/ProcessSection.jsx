import {
  FiClipboard,
  FiEdit3,
  FiTool,
  FiCheckSquare,
  FiSettings,
  FiHeadphones,
} from "react-icons/fi";

const processSteps = [
  {
    step: "01",
    title: "Consultation & Site Survey",
    icon: <FiClipboard />,
  },
  {
    step: "02",
    title: "Engineering & Design",
    icon: <FiEdit3 />,
  },
  {
    step: "03",
    title: "Manufacturing",
    icon: <FiTool />,
  },
  {
    step: "04",
    title: "Testing & Quality Assurance",
    icon: <FiCheckSquare />,
  },
  {
    step: "05",
    title: "Installation & Commissioning",
    icon: <FiSettings />,
  },
  {
    step: "06",
    title: "Support & Maintenance",
    icon: <FiHeadphones />,
  },
];

export default function ProcessSection() {
  return (
    <section className="index-process-section">
      <div className="index-process-grid-bg"></div>
      <div className="index-process-shape index-process-shape-one"></div>
      <div className="index-process-shape index-process-shape-two"></div>

      <div className="container position-relative">
        <div className="index-process-heading text-center">
          <span className="index-process-tag">How We Work</span>

          <h2>
            Our Project Execution <span>Process</span>
          </h2>

          <p>
            A structured, transparent, and quality-driven approach from the
            first discussion to long-term technical support.
          </p>
        </div>

        <div className="index-process-timeline">
          <div className="index-process-main-line"></div>

          <div className="row g-4">
            {processSteps.map((item, index) => (
              <div className="col-lg-4 col-md-6" key={item.step}>
                <div className="index-process-step-card">
                  <span className="index-process-step-number">{item.step}</span>

                  <div className="index-process-icon-wrap">
                    <div className="index-process-icon">{item.icon}</div>
                  </div>

                  <div className="index-process-card-content">
                    <span className="index-process-small-step">
                      Step {index + 1}
                    </span>

                    <h3>{item.title}</h3>
                  </div>

                  <span className="index-process-card-arrow">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="index-process-bottom-note">
          <span></span>
          <p>
            One team. One responsibility. Complete project ownership from
            concept to commissioning.
          </p>
          <span></span>
        </div>
      </div>
    </section>
  );
}