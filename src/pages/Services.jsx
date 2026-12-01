import { Link } from "react-router-dom";
import { gallery, services, whatsappLink } from "../data";

export default function Services() {
  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">The floor plan</p>
        <h1>
          One shop. <span>Two engines.</span>
        </h1>
        <p className="lede">
          Mornings belong to the counter: copies, CVs, laminating, and the government
          forms people used to travel for. Evenings belong to the press: labels,
          shirts, mugs, canvas, and event packs. Both run from Mdanyana Road.
        </p>
      </header>
      <div className="crop marks" style={{ maxWidth: 520, marginTop: "1.4rem" }}>
        <img
          src="/flyers/services.jpg"
          alt="Services poster: Printing Services, Digital, Business Printing, Sublimation Printing, Banners, and Free Wi-Fi."
        />
      </div>
      <div className="service-list">
        {services.map((item) => {
          const photos = gallery.filter((shot) => shot.cat === item.title);
          return (
            <article className="service" key={item.code} id={item.code}>
              <div className="code">{item.code}</div>
              <div>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
              </div>
              <div>
                <span className="tag">{item.price}</span>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="fine" style={{ marginTop: "0.6rem" }}>
                  {item.note}
                </p>
              </div>
              {(item.flyer || photos.length > 0) && (
                <div className="service-photos">
                  {item.flyer ? <img src={item.flyer} alt={item.title} /> : null}
                  {photos.map((shot) => (
                    <img key={shot.src} src={shot.src} alt={shot.title} />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
      <div className="hero-actions">
        <a
          className="btn btn-gold"
          href={whatsappLink("Hello Gcugcwa, I would like a quote for ")}
          target="_blank"
          rel="noreferrer"
        >
          Ask for a quote
        </a>
        <Link className="btn btn-ghost" to="/pricing">
          See the price board
        </Link>
      </div>
    </div>
  );
}
