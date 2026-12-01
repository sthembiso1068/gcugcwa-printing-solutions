import { Link } from "react-router-dom";
import { useSite } from "../site";

export default function About() {
  const { site } = useSite();
  const about = site.about || {};

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">{about.kicker}</p>
        <h1>
          {about.title} <span>{about.titleEm}</span>
        </h1>
        <p className="quote">{about.quote}</p>
      </header>
      <div className="split-page">
        <article className="person">
          <p className="kicker">Why this shop exists</p>
          <h2>{about.storyTitle}</h2>
          {(about.story || []).map((paragraph) => (
            <p key={paragraph} style={{ marginTop: "0.8rem" }}>
              {paragraph}
            </p>
          ))}
        </article>
        <article className="info-panel">
          <p className="kicker">How the day is split</p>
          <h2>{about.dayTitle}</h2>
          <ul className="checklist">
            {(about.day || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: "0.9rem" }}>
            <a className="inline" href={site.shop?.maps} target="_blank" rel="noreferrer">
              Find "{site.shop?.name}" on Google Maps
            </a>
          </p>
        </article>
      </div>
      <div className="boards" style={{ marginTop: "1rem" }}>
        <section className="price-board">
          <p className="kicker">On the floor</p>
          <h2>What the shop runs</h2>
          <ul className="checklist">
            {(about.equipment || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="price-board">
          <p className="kicker">For tenders & vendors</p>
          <h2>Who we are on paper</h2>
          <ul className="checklist">
            {(about.tender || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="btn btn-navy" style={{ margin: "0.8rem 0 1rem" }} to="/contact">
            Request the company file
          </Link>
        </section>
      </div>
    </div>
  );
}
