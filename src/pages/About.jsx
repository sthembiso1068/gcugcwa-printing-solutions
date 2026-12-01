import { Link } from "react-router-dom";
import { ADDRESS, MAPS } from "../data";

export default function About() {
  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">The owner</p>
        <h1>
          Sipho Isinamuva <span>Nzama.</span>
        </h1>
        <p className="quote">Think ink, think us. Fast printing, flawless results.</p>
      </header>
      <div className="split-page">
        <article className="person">
          <p className="kicker">Why this shop exists</p>
          <h2>A counter for Nsimbini. A press for the bottle buyers.</h2>
          <p>
            Gcugcwa Printing Solutions is a sole proprietorship, fully owned and run
            by Sipho Isinamuva Nzama, from {ADDRESS}. It grew from two gaps he could
            see clearly.
          </p>
          <p style={{ marginTop: "0.8rem" }}>
            Families and learners were paying taxi fare into town for a CV, a school
            project, a PSIRA renewal, or a SARS tax number. At the same time, small
            buyers of plastic bottles — motor oil, brake fluid, antifreeze,
            detergents, cosmetics — left with plain containers and nowhere nearby to
            get a tough, full-colour label in a small batch.
          </p>
          <p style={{ marginTop: "0.8rem" }}>
            Sipho works days as a dispatch assistant manager in plastics packaging.
            That floor is where many of those bottle buyers already stand. Gcugcwa
            meets them there, then prints the label back on Mdanyana Road.
          </p>
        </article>
        <article className="info-panel">
          <p className="kicker">How the day is split</p>
          <h2>Counter by day. Press after six.</h2>
          <ul className="checklist">
            <li>07:30–17:30, Monday to Saturday: the shop attendant runs copies, CVs, Wi-Fi, and order intake.</li>
            <li>Evenings and weekends: Sipho does the layouts, label runs, heat press, and quality check.</li>
            <li>Every custom job gets a digital proof. Production starts after you approve it.</li>
            <li>Industrial labels use waterproof vinyl and pigment ink so oil and moisture do not wipe the print off.</li>
            <li>Delivery covers Ntabankulu, Nsimbini, and the surrounding KZN and Eastern Cape corridor.</li>
          </ul>
          <p style={{ marginTop: "0.9rem" }}>
            <a className="inline" href={MAPS} target="_blank" rel="noreferrer">
              Find “Gcugcwa printing solutions” on Google Maps
            </a>
          </p>
        </article>
      </div>
      <div className="boards" style={{ marginTop: "1rem" }}>
        <section className="price-board">
          <p className="kicker">On the floor</p>
          <h2>What the shop runs</h2>
          <ul className="checklist">
            <li>Sublimation printer and heat presses for mugs, shirts, and caps</li>
            <li>Inkjet tank printers and a laminator</li>
            <li>Computers for design and online applications</li>
            <li>High-speed Wi-Fi for customers</li>
          </ul>
        </section>
        <section className="price-board">
          <p className="kicker">For tenders & vendors</p>
          <h2>Who we are on paper</h2>
          <ul className="checklist">
            <li>100% Black-owned exempted micro enterprise</li>
            <li>Level 1 B-BBEE contributor</li>
            <li>Printing, branding, banners, bottled water, school packs, and short-course training</li>
            <li>Registration numbers are issued with a tender pack on request. They are not published here.</li>
          </ul>
          <Link className="btn btn-navy" style={{ margin: "0.8rem 0 1rem" }} to="/contact">
            Request the company file
          </Link>
        </section>
      </div>
    </div>
  );
}
