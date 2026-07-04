import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import { products } from "@/data/products";

export default function ProductCategories() {
  return (
    <section className="product-categories">

      <div className="container">

        <div className="section-heading text-center">

          <span className="section-tag">
            Product Categories
          </span>

          <h2>
            Engineered Products For <span>Industrial Excellence</span>
          </h2>

        </div>

        {products.map((product, index) => (

          <div
            className={`row align-items-center product-row ${
              index % 2 !== 0 ? "flex-lg-row-reverse" : ""
            }`}
            key={product.id}
          >

            <div className="col-lg-6">

              <div className="product-image">

                <Image
                  src={product.image}
                  alt={product.title}
                />

                <div className="product-number">
                  {product.id}
                </div>

              </div>

            </div>

            <div className="col-lg-6">

              <div className="product-content">

                <span className="product-subtitle">
                  {product.title}
                </span>

                <h3>
                  {product.subtitle}
                </h3>

                <p>
                  {product.description}
                </p>

                <h5>
                  {product.heading}
                </h5>

                <ul>

                  {product.list.map((item) => (

                    <li key={item}>

                      <FiCheck />

                      {item}

                    </li>

                  ))}

                </ul>

                {product.applications && (

                  <>

                    <h5>
                      Applications
                    </h5>

                    <ul>

                      {product.applications.map((item) => (

                        <li key={item}>

                          <FiCheck />

                          {item}

                        </li>

                      ))}

                    </ul>

                  </>

                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}