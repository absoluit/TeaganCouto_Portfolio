import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getServices } from "../services/servicesService";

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
          {services.map((service) => (
            <div className="serviceCard" key={service.id}>
              <div className="serviceTextContainer">
                <h3 className="serviceName">{service.title}</h3>
                <p className="serviceDescription">{service.description}</p>
              </div>
            </div>
          ))}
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