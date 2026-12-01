import { useEffect, useMemo, useRef, useState } from "react";
import { gallery, whatsappLink, workTabs } from "../data";

export default function Work() {
  const cats = workTabs;
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);
  const items = useMemo(
    () => (cat === "All" ? gallery : gallery.filter((item) => item.cat === cat)),
    [cat]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">From the press floor</p>
        <h1>
          Our <span>work.</span>
        </h1>
        <p className="lede">
          Each tab uses the name printed on the poster: Printing Services, Business
          Printing, Sublimation Printing, Canvas Frames, and Graduation Packages.
          The pictures sit under the words that are actually on them.
        </p>
      </header>
      <div className="filters" role="tablist" aria-label="Filter the work">
        {cats.map((name) => (
          <button key={name} type="button" className={cat === name ? "on" : ""} onClick={() => setCat(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="masonry">
        {items.map((item) => (
          <button className="shot" type="button" key={item.src} onClick={() => setOpen(item)}>
            <img src={item.src} alt={item.title} />
            <strong>{item.title}</strong>
            <span>{item.caption}</span>
          </button>
        ))}
      </div>
      {open ? (
        <dialog
          className="lightbox"
          ref={dialogRef}
          onClose={() => setOpen(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialogRef.current?.close();
          }}
        >
          <figure>
            <button type="button" onClick={() => dialogRef.current?.close()}>
              Close
            </button>
            <img src={open.src} alt={open.title} />
            <figcaption>
              <strong>{open.title}</strong>
              <p>{open.caption}</p>
            </figcaption>
          </figure>
        </dialog>
      ) : null}
      <div className="hero-actions">
        <a
          className="btn btn-gold"
          href={whatsappLink("Hello Gcugcwa, I want something like the work on your site. ")}
          target="_blank"
          rel="noreferrer"
        >
          Order something like this
        </a>
      </div>
    </div>
  );
}
