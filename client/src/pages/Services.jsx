import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      name: "Plumbing",
      icon: "🔧",
      description:
        "Leak repairs, tap installation, pipe maintenance and more.",
      rating: "4.8",
      reviews: "124",
      price: "299",
      duration: "1–2 hrs",
      type: "plumbing",
    },
    {
      name: "AC Service",
      icon: "❄️",
      description:
        "AC cleaning, repair, gas filling and regular maintenance.",
      rating: "4.9",
      reviews: "186",
      price: "499",
      duration: "1–2 hrs",
      type: "ac",
    },
    {
      name: "Cleaning",
      icon: "🧹",
      description:
        "Home cleaning, deep cleaning, kitchen and bathroom cleaning.",
      rating: "4.8",
      reviews: "215",
      price: "399",
      duration: "2–4 hrs",
      type: "cleaning",
    },
    {
      name: "Electrical",
      icon: "⚡",
      description:
        "Switch repairs, wiring, fan installation and electrical work.",
      rating: "4.7",
      reviews: "98",
      price: "299",
      duration: "1–2 hrs",
      type: "electrical",
    },
    {
      name: "Appliance Repair",
      icon: "🪛",
      description:
        "Professional repair for common household appliances.",
      rating: "4.8",
      reviews: "87",
      price: "399",
      duration: "1–3 hrs",
      type: "appliance",
    },
    {
      name: "Home Repair",
      icon: "🏠",
      description:
        "General home maintenance, fixtures and minor repairs.",
      rating: "4.9",
      reviews: "76",
      price: "349",
      duration: "1–3 hrs",
      type: "home",
    },
  ];

  return (
    <div className="services-page">

      {/* ================= HEADER ================= */}

      <section className="services-hero">

        <div className="services-hero-content">

          <span className="section-label">
            SMARTSERVE SERVICES
          </span>

          <h1>
            Professional help,
            <br />
            <span>right at your doorstep.</span>
          </h1>

          <p>
            Choose from trusted home services and
            book a professional in just a few clicks.
          </p>

        </div>

      </section>


      {/* ================= SERVICE LIST ================= */}

      <section className="services-container">

        <div className="services-heading">

          <div>
            <h2>Popular Services</h2>

            <p>
              Everything you need to keep your
              home running smoothly.
            </p>
          </div>

          <div className="service-count">
            {services.length} Services
          </div>

        </div>


        <div className="services-grid">

          {services.map((service) => (

            <div
              className="service-card"
              key={service.name}
            >

              {/* Card top */}

              <div className="service-card-top">

                <div
                  className={`service-icon ${service.type}`}
                >
                  {service.icon}
                </div>

                <span className="verified-service">
                  ✓ Verified
                </span>

              </div>


              {/* Service information */}

              <h3>
                {service.name}
              </h3>

              <p className="service-description">
                {service.description}
              </p>


              {/* Rating */}

              <div className="service-rating">

                <span className="star">
                  ★
                </span>

                <strong>
                  {service.rating}
                </strong>

                <span>
                  ({service.reviews} reviews)
                </span>

              </div>


              {/* Service metadata */}

              <div className="service-meta">

                <div>
                  <span>Starting from</span>
                  <strong>
                    ₹{service.price}
                  </strong>
                </div>

                <div>
                  <span>Duration</span>
                  <strong>
                    {service.duration}
                  </strong>
                </div>

              </div>


              {/* Book button */}

              <Link
                to="/book-service"
                state={{
                  service: service.name,
                }}
                className="service-book-button"
              >
                Book Now
                <span>→</span>
              </Link>

            </div>

          ))}

        </div>

      </section>


      {/* ================= TRUST SECTION ================= */}

      <section className="services-trust">

        <div className="trust-item">

          <div className="trust-icon">
            ✓
          </div>

          <div>
            <h3>Verified Professionals</h3>
            <p>
              Skilled service providers you can trust.
            </p>
          </div>

        </div>


        <div className="trust-item">

          <div className="trust-icon">
            🛡️
          </div>

          <div>
            <h3>Reliable Service</h3>
            <p>
              Professional service at your convenience.
            </p>
          </div>

        </div>


        <div className="trust-item">

          <div className="trust-icon">
            📅
          </div>

          <div>
            <h3>Flexible Scheduling</h3>
            <p>
              Choose a date and time that suits you.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Services;