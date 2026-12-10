import { useState, useEffect } from "react";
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
      <section className="servicesSection">
        <h1>services/</h1>

        {loading && <p>One moment..</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && services.length === 0 && (
          <p>No services yet.</p>
        )}

        <div className="fileList">
          {services.map((service) => (
            <article className="fileEntry" key={service.id}>
              <h2><span aria-hidden="true">▤</span> {service.title}</h2>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Services;