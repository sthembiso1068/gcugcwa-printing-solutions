import { useState } from "react";
import { useSite } from "../site";

export default function Contact() {
  const { site, wa, tel } = useSite();
  const shop = site.shop || {};
  const [name, setName] = useState("");
  const [service, setService] = useState(site.services?.[0]?.title || "");
  const [detail, setDetail] = useState("");

  function send(event) {
    event.preventDefault();
    const text = `Hello ${shop.name}. My name is ${name || "a customer"}. I need: ${service}. ${detail}`.trim();
    window.open(wa(text), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">The counter is open</p>
        <h1>
          Talk to <span>the shop.</span>
        </h1>
        <p className="lede">
          The fastest way in is WhatsApp. Send the photo, the wording, or the bottle size. A person replies from the Nsimbini shop.
        </p>
      </header>
      <div className="contact-grid">
        <aside className="info-panel">
          <p className="kicker">Direct</p>
          <a className="phone-xl" href={`tel:${tel}`}>
            {shop.phone}
          </a>
          <p style={{ marginTop: "0.8rem" }}>
            <a href={`mailto:${shop.email}`}>{shop.email}</a>
          </p>
          <p style={{ marginTop: "0.7rem" }}>
            <a href={shop.maps} target="_blank" rel="noreferrer">
              {shop.address}
            </a>
          </p>
          <ul className="hours">
            <li>
              <span>Counter</span>
              <span>{shop.hours}</span>
            </li>
            <li>
              <span>WhatsApp</span>
              <span>Orders any day</span>
            </li>
            <li>
              <span>Facebook</span>
              <span>{shop.facebook}</span>
            </li>
            <li>
              <span>TikTok</span>
              <span>
                <a href={shop.tiktok} target="_blank" rel="noreferrer">
                  {shop.tiktokLabel}
                </a>
              </span>
            </li>
            <li>
              <span>YouTube</span>
              <span>{shop.youtube}</span>
            </li>
          </ul>
        </aside>
        <form className="form" onSubmit={send}>
          <p className="kicker">Opens WhatsApp with your message</p>
          <h2 style={{ fontSize: "2rem" }}>Start the job.</h2>
          <label>
            Your name
            <input value={name} onChange={(e) => setName(e.target.value)} name="name" autoComplete="name" required />
          </label>
          <label>
            What do you need?
            <select value={service} onChange={(e) => setService(e.target.value)}>
              {(site.services || []).map((item) => (
                <option key={item.code}>{item.title}</option>
              ))}
              <option>Reseller signup</option>
              <option>Skills Academy</option>
              <option>Tender or company documents</option>
            </select>
          </label>
          <label>
            Details, sizes, or the date you need it
            <textarea rows={5} value={detail} onChange={(e) => setDetail(e.target.value)} required />
          </label>
          <button className="btn btn-gold" type="submit">
            Send on WhatsApp
          </button>
          <p className="fine">This opens WhatsApp on your phone or computer. Nothing is stored on this website.</p>
        </form>
      </div>
    </div>
  );
}
