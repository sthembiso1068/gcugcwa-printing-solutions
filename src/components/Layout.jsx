import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  ADDRESS,
  EMAIL,
  MAPS,
  PHONE_DISPLAY,
  PHONE_TEL,
  TIKTOK,
  WHATSAPP,
  nav,
} from "../data";

export default function Layout() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="utility">
        <div className="utility-inner">
          <span>Nsimbini · Mdanyana Road · Ntabankulu · Mon–Sat 07:30–17:30</span>
          <span>
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
            {" · "}
            <a href={`mailto:${EMAIL}`}>Email the shop</a>
          </span>
        </div>
      </div>
      <header className={open ? "site-header menu-open" : "site-header"}>
        <div className="header-inner">
          <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
            <img src="/brand/logo-mark.png" alt="" />
            <div>
              <strong>Gcugcwa Printing</strong>
              <span>Think ink, think us</span>
            </div>
          </NavLink>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={open ? "nav open" : "nav"}>
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <a className="btn btn-gold header-cta" href={WHATSAPP} target="_blank" rel="noreferrer">
            WhatsApp the shop
          </a>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-grid">
            <div>
              <h2>Gcugcwa Printing Solutions</h2>
              <p>
                A rural print floor, internet café, and label shop on Mdanyana Road.
                Owned by Sipho Isinamuva Nzama. Training arm: Isinamuva Skills Academy.
              </p>
              <p style={{ marginTop: "0.7rem" }}>
                <a className="gold" href={MAPS} target="_blank" rel="noreferrer">
                  {ADDRESS}
                </a>
              </p>
            </div>
            <div>
              <p className="kicker" style={{ color: "var(--gold)" }}>
                Visit
              </p>
              <div className="foot-links" style={{ marginTop: "0.6rem" }}>
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <a href={WHATSAPP} target="_blank" rel="noreferrer">
                  WhatsApp orders
                </a>
                <a href={TIKTOK} target="_blank" rel="noreferrer">
                  TikTok @gcugcwa_printing13
                </a>
              </div>
            </div>
            <div>
              <p className="kicker" style={{ color: "var(--gold)" }}>
                The floor
              </p>
              <div className="foot-links" style={{ marginTop: "0.6rem" }}>
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/pricing">Prices</NavLink>
                <NavLink to="/work">Our Work</NavLink>
                <NavLink to="/resellers">Resellers</NavLink>
                <NavLink to="/academy">Skills Academy</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
              </div>
            </div>
          </div>
          <p className="legal">
            Proudly owned by Sipho Isinamuva Nzama · 100% Black-owned · Level 1 B-BBEE EME ·
            Serving Nsimbini with quality, speed, and care.
          </p>
        </div>
      </footer>
      <a className="wa-tab" href={WHATSAPP} target="_blank" rel="noreferrer">
        <span className="wa-long">WhatsApp {PHONE_DISPLAY}</span>
        <span className="wa-short">WhatsApp</span>
      </a>
    </>
  );
}
