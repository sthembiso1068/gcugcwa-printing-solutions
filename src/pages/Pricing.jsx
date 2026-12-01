import { useSite } from "../site";

export default function Pricing() {
  const { site, wa } = useSite();
  const intro = site.priceIntro || {};
  const grad = site.graduation || {};

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">{intro.kicker}</p>
        <h1>
          {intro.title} <span>{intro.titleEm}</span>
        </h1>
        <p className="lede">{intro.lede}</p>
      </header>

      <section className="grad-block">
        <p className="kicker">{grad.kicker}</p>
        <h2>{grad.title}</h2>
        <p className="quote">{grad.line}</p>
        <p className="note">{grad.note}</p>
        <div className="tiers">
          {(grad.tiers || []).map((tier) => (
            <article key={tier.name}>
              <span>{tier.name}</span>
              <strong>{tier.price}</strong>
              <small>per learner</small>
            </article>
          ))}
        </div>
        <h3>A package can include</h3>
        <ul className="checklist">
          {(grad.includes || []).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="boards">
        {(site.priceGroups || []).map((group) => (
          <section className="price-board" key={group.id} id={group.id}>
            <p className="kicker">{group.kicker}</p>
            <h2>{group.title}</h2>
            {group.note ? <p className="note">{group.note}</p> : null}
            <table>
              <tbody>
                {(group.rows || []).map((row) => (
                  <tr key={row.item}>
                    <td>{row.item}</td>
                    <td>{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      <div className="hero-actions">
        <a className="btn btn-gold" href={wa("Hello Gcugcwa, please quote me on: ")} target="_blank" rel="noreferrer">
          Get a written quote
        </a>
      </div>
    </div>
  );
}
