import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useSite } from "../site";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Prices" },
  { to: "/work", label: "Our Work" },
  { to: "/resellers", label: "Resellers" },
  { to: "/academy", label: "Skills Academy" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  const { site, tel, wa } = useSite();
  const shop = site.shop || {};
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
          <span>{shop.utility}</span>
          <span>
            <a href={`tel:${tel}`}>{shop.phone}</a>
            {" | "}
            <a href={`mailto:${shop.email}`}>Email the shop</a>
          </span>
        </div>
      </div>
      <header className={open ? "site-header menu-open" : "site-header"}>
        <div className="header-inner">
          <NavLink className="brand" to="/" onClick={() => setOpen(false)}>
            <img src="/brand/logo-mark.png" alt="" />
            <div>
              <strong>{shop.shortName}</strong>
              <span>{shop.tagline}</span>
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
          <a className="btn btn-gold header-cta" href={wa("Hello Gcugcwa Printing Solutions. ")} target="_blank" rel="noreferrer">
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
              <h2>{shop.name}</h2>
              <p>{shop.footer}</p>
              <p style={{ marginTop: "0.7rem" }}>
                <a className="gold" href={shop.maps} target="_blank" rel="noreferrer">
                  {shop.address}
                </a>
              </p>
            </div>
            <div>
              <p className="kicker" style={{ color: "var(--gold)" }}>
                Visit
              </p>
              <div className="foot-links" style={{ marginTop: "0.6rem" }}>
                <a href={`tel:${tel}`}>{shop.phone}</a>
                <a href={`mailto:${shop.email}`}>{shop.email}</a>
                <a href={wa("Hello Gcugcwa Printing Solutions. ")} target="_blank" rel="noreferrer">
                  WhatsApp orders
                </a>
                <a href={shop.tiktok} target="_blank" rel="noreferrer">
                  TikTok {shop.tiktokLabel}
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
                <NavLink to="/dashboard">Shop desk</NavLink>
              </div>
            </div>
          </div>
          <p className="legal">
            {shop.legal}
          </p>
        </div>
      </footer>
      <a className="wa-tab" href={wa("Hello Gcugcwa Printing Solutions. ")} target="_blank" rel="noreferrer">
        <span className="wa-long">WhatsApp {shop.phone}</span>
        <span className="wa-short">WhatsApp</span>
      </a>
    </>
  );
}
