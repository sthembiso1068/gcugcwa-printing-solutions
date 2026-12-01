import { Link } from "react-router-dom";
import { useSite } from "../site";

export default function Services() {
  const { site, wa } = useSite();
  const intro = site.servicesIntro || {};

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">{intro.kicker}</p>
        <h1>
          {intro.title} <span>{intro.titleEm}</span>
        </h1>
        <p className="lede">{intro.lede}</p>
      </header>
      <div className="service-list">
        {(site.services || []).map((item) => (
          <article className="service" key={item.code} id={item.code}>
            <div className="code">{item.code}</div>
            <div>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
            </div>
            <div>
              <span className="tag">{item.price}</span>
              <ul>
                {(item.points || []).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {item.note ? (
                <p className="fine" style={{ marginTop: "0.6rem" }}>
                  {item.note}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
      <div className="hero-actions">
        <a className="btn btn-gold" href={wa("Hello Gcugcwa, I would like a quote for ")} target="_blank" rel="noreferrer">
          Ask for a quote
        </a>
        <Link className="btn btn-ghost" to="/pricing">
          See the price board
        </Link>
        <Link className="btn btn-ghost" to="/work">
          See finished jobs
        </Link>
      </div>
    </div>
  );
}
