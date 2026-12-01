import { Link } from "react-router-dom";
import { useSite } from "../site";

export default function Home() {
  const { site, wa } = useSite();
  const { shop, home, services, graduation } = site;
  const visit = site.visit || {};
  const gallery = (site.gallery || []).filter((item) => !item.hidden);
  const strip = (home.strip || [])
    .map((src) => gallery.find((item) => item.src === src))
    .filter(Boolean);
  const water = (site.priceGroups || []).find((group) => group.id === "water");
  const canvas = (site.priceGroups || []).find((group) => group.id === "canvas");

  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="kicker">{home.kicker}</p>
          <h1>
            {home.title} <em>{home.titleEm}</em>
          </h1>
          <p className="lede">{home.lede}</p>
          <div className="hero-actions">
            <a className="btn btn-gold" href={wa("Hello Gcugcwa Printing Solutions. ")} target="_blank" rel="noreferrer">
              Order on WhatsApp
            </a>
            <Link className="btn btn-ghost" to="/pricing">
              Open the price board
            </Link>
          </div>
          <div className="fact-row">
            {(home.facts || []).map((fact) => (
              <span className="fact" key={fact}>
                {fact}
              </span>
            ))}
          </div>
        </div>
        <div className="poster-wrap">
          <div className="plate marks">
            <div className="plate-top">
              <strong>Services</strong>
              <span>{shop.phone}</span>
            </div>
            <div className="plate-grid">
              {services.map((item) => (
                <section key={item.code}>
                  <h2>{item.title}</h2>
                  <p>{item.price}</p>
                </section>
              ))}
            </div>
            <p className="plate-wifi">Free Wi-Fi | {shop.owner}</p>
          </div>
          <div className="stamp">
            <b>{home.stamp}</b>
            <span>{home.stampSub}</span>
          </div>
        </div>
      </section>

      <div className="film-head">
        <div>
          <p className="kicker">From the press floor</p>
          <h2>Work that already left the shop</h2>
        </div>
        <Link className="btn btn-ghost" to="/work">
          All the work
        </Link>
      </div>
      <div className="film">
        {strip.map((item) => (
          <figure key={item.src}>
            <img src={item.src} alt={item.title} />
            <figcaption>
              {item.title}
              <small>{item.cat}</small>
            </figcaption>
          </figure>
        ))}
      </div>

      <section className="engines">
        <article className="engine engine-dark">
          <p className="kicker">Engine 01 | The counter</p>
          <h2>{home.counterTitle}</h2>
          <p>{home.counterText}</p>
          <ul>
            {(home.counterPoints || []).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Link className="btn btn-gold" to="/services">
            See every service
          </Link>
        </article>
        <article className="engine engine-light">
          <p className="kicker">Engine 02 | The press</p>
          <h2>{home.pressTitle}</h2>
          <p>{home.pressText}</p>
          <ul>
            {(home.pressPoints || []).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </section>

      <div className="section-head">
        <div>
          <p className="kicker">How an order moves</p>
          <h2>Four steps. No mystery.</h2>
        </div>
      </div>
      <div className="steps">
        {(site.steps || []).map((step) => (
          <article className="step" key={step.n}>
            <b>{step.n}</b>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </article>
        ))}
      </div>

      <div className="section-head">
        <div>
          <p className="kicker">Job docket</p>
          <h2>Eight ways we print.</h2>
        </div>
        <Link className="btn btn-ghost" to="/pricing">
          Full prices
        </Link>
      </div>
      <div className="docket">
        {services.map((item) => (
          <Link to="/services" key={item.code}>
            <span className="code">{item.code}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </div>
            <span className="price">{item.price}</span>
          </Link>
        ))}
      </div>

      <div className="section-head">
        <div>
          <p className="kicker">Written rates</p>
          <h2>Packages, in numbers.</h2>
        </div>
      </div>
      <div className="tickets">
        <article className="ticket">
          <p className="kicker">Canvas</p>
          <h3>Canvas Frames</h3>
          <b>{canvas?.rows?.[0]?.price || "R225"}</b>
          <p>Up to A0. Portrait PVC from the price board.</p>
        </article>
        <article className="ticket">
          <p className="kicker">Events</p>
          <h3>Water Bottle Orders</h3>
          <ul>
            {(water?.rows || []).map((row) => (
              <li key={row.item}>
                <span>{row.item}</span>
                <span>{row.price}</span>
              </li>
            ))}
          </ul>
          <p>{water?.note}</p>
        </article>
        <article className="ticket">
          <p className="kicker">Schools</p>
          <h3>{graduation.title}</h3>
          <ul>
            {(graduation.tiers || []).map((tier) => (
              <li key={tier.name}>
                <span>{tier.name}</span>
                <span>{tier.price}</span>
              </li>
            ))}
          </ul>
          <p>{graduation.note}</p>
        </article>
      </div>

      <section className="band">
        <div className="crest crest-small">
          <span>ISA</span>
          <small>Isinamuva Skills Academy</small>
        </div>
        <div>
          <p className="kicker">Sister floor | Isinamuva Skills Academy</p>
          <h2>{site.coursesIntro?.motto}</h2>
          <p>
            The same computers and presses teach Word, Excel, print design, cashier work, security
            awareness, and how to start a small business.
          </p>
        </div>
        <Link className="btn btn-gold" to="/academy">
          Course list
        </Link>
      </section>

      <section className="visit">
        <div>
          <p className="kicker">The shop</p>
          <h2>{visit.title}</h2>
          <p className="lede">{visit.lede}</p>
          <div className="hero-actions">
            <Link className="btn btn-navy" to="/contact">
              Place an order
            </Link>
            <Link className="btn btn-ghost" to="/resellers">
              Sell with us
            </Link>
          </div>
        </div>
        <div className="visit-side">
          <p className="kicker">Hours</p>
          <ul className="hours">
            <li>
              <span>Counter</span>
              <span>{shop.hours}</span>
            </li>
            <li>
              <span>Press block</span>
              <span>{shop.hoursPress}</span>
            </li>
            <li>
              <span>Proofs</span>
              <span>{shop.proofs}</span>
            </li>
            <li>
              <span>Wi-Fi</span>
              <span>{shop.wifi}</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
