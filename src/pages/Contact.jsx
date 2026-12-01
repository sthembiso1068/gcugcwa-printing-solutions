import { useState } from "react";
import {
  ADDRESS,
  EMAIL,
  MAPS,
  PHONE_DISPLAY,
  PHONE_TEL,
  TIKTOK,
  services,
  whatsappLink,
} from "../data";

export default function Contact() {
  const [name, setName] = useState("");
  const [service, setService] = useState(services[0].title);
  const [detail, setDetail] = useState("");

  function send(event) {
    event.preventDefault();
    const text = `Hello Gcugcwa Printing Solutions. My name is ${name || "a customer"}. I need: ${service}. ${detail}`.trim();
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">The counter is open</p>
        <h1>
          Talk to <span>the shop.</span>
        </h1>
        <p className="lede">
          The fastest way in is WhatsApp. Send the photo, the wording, or the bottle
          size. A person replies from the Nsimbini shop.
        </p>
      </header>
      <div className="contact-grid">
        <aside className="info-panel">
          <p className="kicker">Direct</p>
          <a className="phone-xl" href={`tel:${PHONE_TEL}`}>
            {PHONE_DISPLAY}
          </a>
          <p style={{ marginTop: "0.8rem" }}>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p style={{ marginTop: "0.7rem" }}>
            <a href={MAPS} target="_blank" rel="noreferrer">
              {ADDRESS}
            </a>
          </p>
          <ul className="hours">
            <li>
              <span>Counter</span>
              <span>Mon–Sat 07:30–17:30</span>
            </li>
            <li>
              <span>WhatsApp</span>
              <span>Orders any day</span>
            </li>
            <li>
              <span>Facebook</span>
              <span>Gcugcwa printing solutions</span>
            </li>
            <li>
              <span>TikTok</span>
              <span>
                <a href={TIKTOK} target="_blank" rel="noreferrer">
                  @gcugcwa_printing13
                </a>
              </span>
            </li>
            <li>
              <span>YouTube</span>
              <span>Gcugcwa printing</span>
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
              {services.map((item) => (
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
          <p className="fine">
            This opens WhatsApp on your phone or computer. Nothing is stored on this
            website.
          </p>
        </form>
      </div>
    </div>
  );
}
