import { useSite } from "../site";

export default function Resellers() {
  const { site, wa } = useSite();
  const reseller = site.reseller || {};

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">{reseller.kicker}</p>
        <h1>
          {reseller.title} <span>{reseller.titleEm}</span>
        </h1>
        <p className="lede">{reseller.lede}</p>
      </header>
      <p className="banner-line">{reseller.headline}</p>
      <div className="split-page">
        <article className="info-panel">
          <p className="kicker">Who it is for</p>
          <h2>{reseller.whoTitle}</h2>
          <ul className="checklist">
            {(reseller.who || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="info-panel">
          <p className="kicker">How it works</p>
          <h2>Join the reseller platform.</h2>
          <ul className="checklist">
            {(reseller.points || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a
            className="btn btn-gold"
            style={{ marginTop: "1rem" }}
            href={wa("Hello Gcugcwa, I want to join the reseller platform. My name is ")}
            target="_blank"
            rel="noreferrer"
          >
            Join on WhatsApp
          </a>
        </article>
      </div>
      <div className="section-head">
        <div>
          <p className="kicker">The catalogue in your pocket</p>
          <h2>What resellers sell.</h2>
        </div>
      </div>
      <div className="fact-row">
        {(reseller.sells || []).map((item) => (
          <span className="fact" key={item}>
            {item}
          </span>
        ))}
      </div>
      <div className="fact-row" style={{ marginTop: "0.7rem" }}>
        {(reseller.perks || []).map((item) => (
          <span className="fact" key={item}>
            {item}
          </span>
        ))}
      </div>
      <p className="lede" style={{ marginTop: "1.2rem" }}>
        Production stays at {site.shop?.address}. You do not deliver blanks or chase ink. You find the customer.
      </p>
    </div>
  );
}
