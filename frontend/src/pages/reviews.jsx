import { useState, useEffect } from "react";
import { getReferences } from "../services/referencesService";

function Reviews() {
  const [references, setReferences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getReferences()
      .then((response) => setReferences(response.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="reviews">
      {/* Testimonials are loaded from the database. */}
      <section className="reviewsSection">
        <div className="reviewsTitleContainer">
          <h2 className="reviewsTitle">References</h2>
        </div>

        {loading && <p>One moment..</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && references.length === 0 && (
          <p>No references yet.</p>
        )}

        <div className="reviewsContainer">
          {references.map((reference) => (
            <div className="reviewCard" key={reference.id}>
              <h3 className="reviewName">{reference.name}</h3>
              <p className="reviewText">{reference.testimonial}</p>
              {reference.position && (
                <p className="reviewPosition">{reference.position}</p>
              )}
              {reference.company && (
                <p className="reviewCompany">{reference.company}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Reviews;