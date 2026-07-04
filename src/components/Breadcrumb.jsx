import Image from "next/image";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

export default function Breadcrumb({
  title,
  currentPage,
  backgroundImage,
}) {
  return (
    <section className="breadcrumb-section">
      <div className="breadcrumb-bg">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          className="breadcrumb-image"
        />
      </div>

      <div className="breadcrumb-overlay"></div>

      <div className="breadcrumb-pattern"></div>

      <div className="container position-relative">
        <div className="breadcrumb-content">

          <div className="breadcrumb-nav">
            <Link href="/">Home</Link>

            <FiChevronRight />

            <span>{currentPage}</span>
          </div>

          <h1>{title}</h1>

          <div className="breadcrumb-line"></div>

        </div>
      </div>
    </section>
  );
}