import { flyers, priceGroups, whatsappLink } from "../data";

export default function Pricing() {
  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">Rand, on the wall</p>
        <h1>
          The price <span>board.</span>
        </h1>
        <p className="lede">
          These are the standard walk-in and package rates. Design time, odd sizes,
          and courier are quoted before we print. You approve a proof on WhatsApp
          first.
        </p>
      </header>
      <div className="boards">
        {priceGroups.map((group) => (
          <section className="price-board" key={group.id} id={group.id}>
            <p className="kicker">{group.kicker}</p>
            <h2>{group.title}</h2>
            {group.note ? <p className="note">{group.note}</p> : null}
            <table>
              <tbody>
                {group.rows.map(([name, price]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      <div className="section-head">
        <div>
          <p className="kicker">The same numbers, on paper</p>
          <h2>Posters from the shop.</h2>
        </div>
      </div>
      <div className="poster-grid">
        {flyers
          .filter((f) => !f.src.includes("resellers") && !f.src.includes("banners") && !f.src.includes("services"))
          .map((flyer) => (
            <article className="sheet-card" key={flyer.src}>
              <img src={flyer.src} alt={flyer.title} />
              <h3>{flyer.title}</h3>
              <p>{flyer.caption}</p>
            </article>
          ))}
      </div>
      <div className="hero-actions">
        <a
          className="btn btn-gold"
          href={whatsappLink("Hello Gcugcwa, please quote me on: ")}
          target="_blank"
          rel="noreferrer"
        >
          Get a written quote
        </a>
      </div>
    </div>
  );
}
