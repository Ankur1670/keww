import {
  FiAward,
  FiBriefcase,
  FiCpu,
  FiMapPin,
  FiShield,
  FiTrendingUp,
} from "react-icons/fi";

const stats = [
  {
    value: "38+",
    label: "Years of Experience",
    icon: <FiAward />,
  },
  {
    value: "100+",
    label: "Industrial Clients",
    icon: <FiBriefcase />,
  },
  {
    value: "1000+",
    label: "Panels Delivered",
    icon: <FiCpu />,
  },
  {
    value: "Pan India",
    label: "States Served",
    icon: <FiMapPin />,
  },
  {
    value: "A-Class",
    label: "Government Contractor",
    icon: <FiShield />,
  },
  {
    value: "ISO 9001:2015",
    label: "Quality Certification",
    icon: <FiTrendingUp />,
  },
];

export default function Statistics() {
  return (
    <section className="statistics-section">
      <div className="stats-pattern"></div>
      <div className="stats-glow stats-glow-left"></div>
      <div className="stats-glow stats-glow-right"></div>

      <div className="container position-relative">
        <div className="stats-heading text-center">
          <span className="section-tag stats-tag">Our Track Record</span>

          <h2>
            KEEW Control <span>in Numbers</span>
          </h2>

          <p>
            Built on experience, trusted by industries, and driven by
            engineering excellence.
          </p>
        </div>

        <div className="row g-4">
          {stats.map((stat) => (
            <div className="col-xl-2 col-lg-4 col-md-4 col-sm-6" key={stat.label}>
              <div className="stat-card">
                <div className="stat-icon">{stat.icon}</div>

                <h3>{stat.value}</h3>

                <p>{stat.label}</p>

                <span className="stat-card-line"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}