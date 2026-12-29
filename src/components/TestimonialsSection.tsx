import { testimonials } from "@/lib/testimonials";

export function TestimonialsSection() {
  return (
    <section className="section" id="testimonials">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Client testimonials</p>
          <h2>What sellers say after closing.</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <figure className="testimonial" key={item.id}>
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption>{item.attribution}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
