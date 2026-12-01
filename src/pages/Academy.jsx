import { Link } from "react-router-dom";
import { courses, whatsappLink } from "../data";

export default function Academy() {
  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">Isinamuva Skills Academy</p>
        <h1>
          Learn skills. <span>Build a future.</span>
        </h1>
      </header>
      <section className="academy-hero">
        <img src="/flyers/isa-logo.jpg" alt="Isinamuva Skills Academy crest" />
        <div>
          <p className="lede">
            ISA runs inside the print shop. When the counter is quieter, the
            computers, printers, and heat press become a classroom for youth and
            school-leavers around Nsimbini and Ntabankulu. Courses are practical and
            short. You leave able to do the task, not only able to name it.
          </p>
          <p className="lede" style={{ marginTop: "0.8rem" }}>
            Motto: learn skills, create opportunities, build your future.
          </p>
          <div className="hero-actions">
            <a
              className="btn btn-gold"
              href={whatsappLink("Hello Isinamuva Skills Academy, I want to join a course in ")}
              target="_blank"
              rel="noreferrer"
            >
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
          <h2>Seven desks. One shop.</h2>
        </div>
      </div>
      <div className="course-grid">
        {courses.map((course) => (
          <article className="course" key={course.title}>
            <h3>{course.title}</h3>
            <ul>
              {course.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <section className="band" style={{ marginTop: "1.4rem" }}>
        <img src="/flyers/banners.jpg" alt="Pull-up banners for the print shop and the academy" />
        <div>
          <p className="kicker">Also on the floor</p>
          <h2>CV writing and online applications.</h2>
          <p>
            Alongside the courses, the academy desk helps with CVs, online job forms,
            and print-and-finish jobs. Ask which cohort is open this month.
          </p>
        </div>
        <a className="btn btn-gold" href="tel:+27680887358">
          Call 068 088 7358
        </a>
      </section>
    </div>
  );
}
