import { Link } from "react-router-dom";
import { WHATSAPP, gallery, services, steps } from "../data";

const strip = [
  "labels-sheet",
  "photo-mugs",
  "canvas-couple",
  "event-shirts",
  "party-cups",
  "business-cards",
].map((key) => gallery.find((item) => item.src.includes(key)));

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="kicker">Siyakwamukela eNsimbini · Plate 00</p>
          <h1>
            Fast printing. <em>Flawless results.</em>
          </h1>
          <p className="lede">
            Gcugcwa Printing Solutions is the walk-in print shop, internet café, and
            label press on Mdanyana Road. Schoolwork, CVs, PSIRA and SARS, waterproof
            product labels, shirts, mugs, canvas, and event water — printed here, not
            a taxi ride away.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href={WHATSAPP} target="_blank" rel="noreferrer">
              Order on WhatsApp
            </a>
            <Link className="btn btn-ghost" to="/pricing">
              Open the price board
            </Link>
          </div>
          <div className="fact-row">
            <span className="fact">Free Wi-Fi</span>
            <span className="fact">Proof in 24 hours</span>
            <span className="fact">Level 1 B-BBEE</span>
            <span className="fact">Mon–Sat 07:30–17:30</span>
          </div>
        </div>
        <div className="poster-wrap">
          <div className="crop marks">
            <img
              src="/flyers/services.jpg"
              alt="Gcugcwa services poster: photocopy, digital help, business print, sublimation, banners, and free Wi-Fi."
            />
          </div>
          <div className="stamp">
            <b>Think ink, think us.</b>
            <span>Owned by Sipho Isinamuva Nzama</span>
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
          <p className="kicker">Engine 01 · The counter</p>
          <h2>The community café.</h2>
          <p>
            Learners, job seekers, and families in Ntabankulu used to spend the taxi
            fare just to print a project or book an ID. The counter on Mdanyana Road
            does that work in the room, with free Wi-Fi.
          </p>
          <ul>
            <li>Copies, CVs, laminating, enlargements</li>
            <li>PSIRA, SARS, Smart ID, bursaries</li>
            <li>Free Wi-Fi while you wait</li>
          </ul>
          <Link className="btn btn-gold" to="/services">
            See every service
          </Link>
        </article>
        <article className="engine engine-light">
          <p className="kicker">Engine 02 · The press</p>
          <h2>Labels for people who buy bottles.</h2>
          <p>
            Small makers of motor oil, brake fluid, antifreeze, detergents, honey,
            and cosmetics need short-run waterproof labels. We design the proof,
            print the batch, and send it.
          </p>
          <ul>
            <li>From R1.50 a label</li>
            <li>Branded water from R600 for 50</li>
            <li>Courier across the corridor</li>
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
        {steps.map((step) => (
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
          <p className="kicker">Price posters</p>
          <h2>The sheets we hand out.</h2>
        </div>
      </div>
      <div className="poster-grid">
        {[
          ["/flyers/canvas.jpg", "Canvas Frames", "R225 to R1,100"],
          ["/flyers/water.jpg", "Water Bottle Orders", "50 · 100 · 200"],
          ["/flyers/graduation.jpg", "2026 Graduation Packages", "R90 to R400+"],
        ].map(([src, title, note]) => (
          <Link className="sheet-card" to="/pricing" key={src}>
            <img src={src} alt={`${title} price poster`} />
            <h3>{title}</h3>
            <p>{note}</p>
          </Link>
        ))}
      </div>

      <section className="band">
        <img src="/flyers/isa-logo.jpg" alt="Isinamuva Skills Academy logo" />
        <div>
          <p className="kicker">Sister floor · Isinamuva Skills Academy</p>
          <h2>Learn today. Lead tomorrow.</h2>
          <p>
            The same computers and presses teach Word, Excel, print design, cashier
            work, security awareness, and how to start a small business.
          </p>
        </div>
        <Link className="btn btn-gold" to="/academy">
          Course list
        </Link>
      </section>

      <section className="visit">
        <div>
          <p className="kicker">The shop</p>
          <h2>Come in, or send the file.</h2>
          <p className="lede">
            Counter hours are 07:30 to 17:30, Monday to Saturday. WhatsApp orders are
            taken any day. Graphic work, labels, and heat-press jobs are finished in
            the evening and on weekends.
          </p>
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
              <span>Mon–Sat 07:30–17:30</span>
            </li>
            <li>
              <span>Press block</span>
              <span>Evenings & weekends</span>
            </li>
            <li>
              <span>Proofs</span>
              <span>Within 24 hours</span>
            </li>
            <li>
              <span>Wi-Fi</span>
              <span>Free for customers</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
