import { Link } from "react-router-dom";
import { useSite } from "../site";

export default function Academy() {
  const { site, wa, tel } = useSite();
  const intro = site.coursesIntro || {};

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">{intro.kicker}</p>
        <h1>
          {intro.title} <span>{intro.titleEm}</span>
        </h1>
      </header>
      <section className="academy-hero">
        <div className="crest">
          <span>ISA</span>
          <small>Isinamuva Skills Academy</small>
          <em>{intro.motto}</em>
        </div>
        <div>
          <p className="lede">{intro.lede}</p>
          <p className="lede" style={{ marginTop: "0.8rem" }}>
            Motto: {intro.mottoLong}
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href={wa("Hello Isinamuva Skills Academy, I want to join a course in ")} target="_blank" rel="noreferrer">
              Ask about the next class
            </a>
            <Link className="btn btn-ghost" to="/resellers">
              Or sell with Gcugcwa
            </Link>
          </div>
        </div>
      </section>
      <div className="section-head">
        <div>
          <p className="kicker">What we teach</p>
          <h2>The desks inside the shop.</h2>
        </div>
      </div>
      <div className="course-grid">
        {(site.courses || []).map((course) => (
          <article className="course" key={course.title}>
            <h3>{course.title}</h3>
            <ul>
              {(course.items || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <section className="band band-plain" style={{ marginTop: "1.4rem" }}>
        <div>
          <p className="kicker">Also on the floor</p>
          <h2>CV writing and online applications.</h2>
          <p>
            Alongside the courses, the academy desk helps with CVs, online job forms, and
            print-and-finish jobs. Ask which cohort is open this month.
          </p>
        </div>
        <a className="btn btn-gold" href={`tel:${tel}`}>
          Call {site.shop?.phone}
        </a>
      </section>
    </div>
  );
}
