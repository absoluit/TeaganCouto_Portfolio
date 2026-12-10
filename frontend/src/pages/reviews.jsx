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
        <h1>reviews/</h1>

        {loading && <p>One moment..</p>}
        {error && <p>Something went wrong: {error}</p>}
        {!loading && !error && references.length === 0 && (
          <p>No references yet.</p>
        )}

        <div className="fileList">
          {references.map((reference) => (
            <article className="fileEntry" key={reference.id}>
              <h2><span aria-hidden="true">▤</span> {reference.name}</h2>
              {reference.position && <p className="fileMeta">{reference.position}</p>}
              {reference.company && <p className="fileMeta">{reference.company}</p>}
              <p>{reference.testimonial}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Reviews;