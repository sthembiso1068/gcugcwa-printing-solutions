import { ADDRESS, whatsappLink } from "../data";

const sells = [
  "Personalised mugs",
  "T-shirts",
  "Phone covers",
  "Business cards",
  "Flyers and posters",
  "Banners",
  "Stickers and labels",
  "Caps",
];

export default function Resellers() {
  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">Gcugcwa resellers</p>
        <h1>
          Your phone. <span>Our press.</span>
        </h1>
        <p className="lede">
          Unemployed youth and neighbours sell personalised print from WhatsApp.
          There is no stock to buy and no machine to rent. Gcugcwa prints the paid
          order. You keep the markup.
        </p>
      </header>
      <div className="split-page">
        <article className="info-panel">
          <p className="kicker">Who it is for</p>
          <h2>If you can send a status, you can sell.</h2>
          <ul className="checklist">
            <li>No printing machine of your own</li>
            <li>No stock sitting in the house</li>
            <li>We send the designs and the price list</li>
            <li>You take the order and the deposit on your phone</li>
            <li>You earn when the customer has paid</li>
          </ul>
          <a
            className="btn btn-gold"
            style={{ marginTop: "1rem" }}
            href={whatsappLink("Hello Gcugcwa, I want to join the reseller platform. My name is ")}
            target="_blank"
            rel="noreferrer"
          >
            Join on WhatsApp
          </a>
        </article>
        <article className="sheet-card">
          <img src="/flyers/resellers.jpg" alt="Gcugcwa resellers platform poster" />
        </article>
      </div>
      <div className="section-head">
        <div>
          <p className="kicker">The catalogue in your pocket</p>
          <h2>What resellers sell.</h2>
        </div>
      </div>
      <div className="fact-row">
        {sells.map((item) => (
          <span className="fact" key={item}>
            {item}
          </span>
        ))}
      </div>
      <p className="lede" style={{ marginTop: "1.2rem" }}>
        Production stays at {ADDRESS}. You do not deliver blanks or chase ink. You
        find the customer.
      </p>
    </div>
  );
}
