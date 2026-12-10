import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getServices } from "../services/servicesService";

function getServiceImage(title) {
  const serviceTitle = title?.toLowerCase() ?? "";

  if (serviceTitle.includes("full")) {
    return "/images/service_fullstackdev.webp";
  }
  if (serviceTitle.includes("backend") || serviceTitle.includes("database")) {
    return "/images/service_backenddev.webp";
  }
  if (serviceTitle.includes("web") || serviceTitle.includes("site")) {
    return "/images/service_webdev.webp";
  }

  return null;
}

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getServices()
      .then((response) => setServices(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="services">
      {/* Each service card is loaded from the database. */}
      <section className="servicesSection">
        <div className="servicesTitleContainer">
          <h2 className="servicesTitle">Services</h2>
        </div>

        {loading && <p>One moment..</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && services.length === 0 && (
          <p>No services yet.</p>
        )}

        <div className="servicesContainer">
          {services.map((service) => {
            const image = getServiceImage(service.title);

            return (
              <div
                className={`serviceCard${image ? "" : " serviceCardTextOnly"}`}
                key={service.id}
              >
                {image && (
                  <div className="serviceImageContainer">
                    <img
                      className="serviceImage"
                      src={image}
                      alt={service.title}
                      width="400"
                      height="500"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
                <div className="serviceTextContainer">
                  <h3 className="serviceName">{service.title}</h3>
                  <p className="serviceDescription">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Invite interested visitors to continue to the contact page. */}
      <section className="contactLink">
        <div className="contactLinkTitleContainer">
          <h2 className="contactLinkTitle">Let's Work Together!</h2>
        </div>
        <p className="contactLinkText">
          If you're interested in working with me or have any questions, feel
          free to <Link to="/contact">reach out</Link> to me. I'd love to hear
          from you!
        </p>
      </section>
    </main>
  );
}

export default Services;