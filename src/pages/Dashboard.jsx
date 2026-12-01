import { useEffect, useState } from "react";
import { defaultSite } from "../data";
import { useSite } from "../site";

const SECTIONS = [
  ["shop", "Shop"],
  ["home", "Home"],
  ["services", "Services"],
  ["prices", "Prices"],
  ["graduation", "Graduation"],
  ["steps", "Order steps"],
  ["academy", "Academy"],
  ["resellers", "Resellers"],
  ["about", "About"],
  ["work", "Finished jobs"],
];

function Field({ label, value, onChange, area }) {
  return (
    <label>
      {label}
      {area ? (
        <textarea rows={4} value={value || ""} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input value={value || ""} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function Lines({ label, items, onChange, addLabel = "Add line" }) {
  const list = items || [];
  function setAt(index, value) {
    onChange(list.map((item, i) => (i === index ? value : item)));
  }
  return (
    <fieldset className="desk-lines">
      <legend>{label}</legend>
      {list.map((item, index) => (
        <div className="desk-row" key={`${label}-${index}`}>
          <input value={item} onChange={(event) => setAt(index, event.target.value)} />
          <button type="button" onClick={() => onChange(list.filter((_, i) => i !== index))}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, ""])}>
        {addLabel}
      </button>
    </fieldset>
  );
}

function Rows({ label, rows, onChange }) {
  const list = rows || [];
  function setAt(index, patch) {
    onChange(list.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }
  return (
    <fieldset className="desk-lines">
      <legend>{label}</legend>
      {list.map((row, index) => (
        <div className="desk-row" key={`${label}-${index}`}>
          <input
            aria-label="Item"
            value={row.item || ""}
            onChange={(event) => setAt(index, { item: event.target.value })}
          />
          <input
            aria-label="Price"
            value={row.price || ""}
            onChange={(event) => setAt(index, { price: event.target.value })}
          />
          <button type="button" onClick={() => onChange(list.filter((_, i) => i !== index))}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...list, { item: "", price: "" }])}>
        Add price
      </button>
    </fieldset>
  );
}

function move(list, index, dir) {
  const next = [...list];
  const target = index + dir;
  if (target < 0 || target >= next.length) return list;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export default function Dashboard() {
  const { site, setSite } = useSite();
  const [key, setKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [draft, setDraft] = useState(site);
  const [dirty, setDirty] = useState(false);
  const [section, setSection] = useState("shop");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [gateError, setGateError] = useState("");

  useEffect(() => {
    if (!dirty) setDraft(site);
  }, [site, dirty]);

  useEffect(() => {
    const saved = sessionStorage.getItem("gcugcwa-desk");
    if (!saved) return;
    fetch("/api/content", { method: "POST", headers: { "X-Dashboard-Key": saved } })
      .then((res) => {
        if (!res.ok) {
          sessionStorage.removeItem("gcugcwa-desk");
          return;
        }
        setKey(saved);
        setUnlocked(true);
      })
      .catch(() => {});
  }, []);

  function edit(next) {
    setDraft(next);
    setDirty(true);
    setStatus("");
  }

  function patch(group, values) {
    edit({ ...draft, [group]: { ...draft[group], ...values } });
  }

  async function unlock(event) {
    event.preventDefault();
    setGateError("");
    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "X-Dashboard-Key": key },
    });
    if (!res.ok) {
      setGateError("That desk key is not right.");
      return;
    }
    sessionStorage.setItem("gcugcwa-desk", key);
    setUnlocked(true);
  }

  async function save() {
    setBusy(true);
    setStatus("Saving…");
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Dashboard-Key": key },
        body: JSON.stringify(draft),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus(body.error || "Could not save.");
        return;
      }
      setSite(body.shop ? body : draft);
      setDirty(false);
      setStatus("Saved. Refresh any open page and the new words are there.");
    } catch {
      setStatus("Could not reach the shop file.");
    } finally {
      setBusy(false);
    }
  }

  if (!unlocked) {
    return (
      <div className="page">
        <form className="gate" onSubmit={unlock}>
          <p className="kicker">Shop desk</p>
          <h1>Open the desk.</h1>
          <p className="lede">Prices, packages, and the words on the site are changed here. The pages stay as text, not as photos of posters.</p>
          <label>
            Desk key
            <input
              type="password"
              value={key}
              autoComplete="current-password"
              onChange={(event) => setKey(event.target.value)}
              required
            />
          </label>
          {gateError ? <p className="desk-error">{gateError}</p> : null}
          <button className="btn btn-gold" type="submit">
            Unlock
          </button>
        </form>
      </div>
    );
  }

  const shop = draft.shop || {};
  const home = draft.home || {};
  const services = draft.services || [];
  const groups = draft.priceGroups || [];
  const grad = draft.graduation || {};
  const academy = draft.coursesIntro || {};
  const reseller = draft.reseller || {};
  const about = draft.about || {};
  const visit = draft.visit || {};

  return (
    <div className="page">
      <header className="page-intro">
        <p className="kicker">Shop desk</p>
        <h1>
          Change the <span>words.</span>
        </h1>
        <p className="lede">
          This is the price board, the packages, and the pages. Finished-job photos stay on Our Work. You can rename them or hide one. Save when a section looks right.
        </p>
      </header>
      <div className="desk">
        <nav className="desk-nav" aria-label="Desk sections">
          {SECTIONS.map(([id, label]) => (
            <button key={id} type="button" className={section === id ? "on" : ""} onClick={() => setSection(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="desk-panel">
          {section === "shop" && (
            <>
              <Field label="Shop name" value={shop.name} onChange={(name) => patch("shop", { name })} />
              <Field label="Short name" value={shop.shortName} onChange={(shortName) => patch("shop", { shortName })} />
              <Field label="Tagline" value={shop.tagline} onChange={(tagline) => patch("shop", { tagline })} />
              <Field label="Owner" value={shop.owner} onChange={(owner) => patch("shop", { owner })} />
              <Field label="Phone" value={shop.phone} onChange={(phone) => patch("shop", { phone })} />
              <Field label="Email" value={shop.email} onChange={(email) => patch("shop", { email })} />
              <Field label="Address" value={shop.address} onChange={(address) => patch("shop", { address })} area />
              <Field label="Google Maps link" value={shop.maps} onChange={(maps) => patch("shop", { maps })} />
              <Field label="Facebook name" value={shop.facebook} onChange={(facebook) => patch("shop", { facebook })} />
              <Field label="TikTok link" value={shop.tiktok} onChange={(tiktok) => patch("shop", { tiktok })} />
              <Field label="TikTok name" value={shop.tiktokLabel} onChange={(tiktokLabel) => patch("shop", { tiktokLabel })} />
              <Field label="YouTube name" value={shop.youtube} onChange={(youtube) => patch("shop", { youtube })} />
              <Field label="Counter hours" value={shop.hours} onChange={(hours) => patch("shop", { hours })} />
              <Field label="Press hours" value={shop.hoursPress} onChange={(hoursPress) => patch("shop", { hoursPress })} />
              <Field label="Proofs" value={shop.proofs} onChange={(proofs) => patch("shop", { proofs })} />
              <Field label="Wi-Fi" value={shop.wifi} onChange={(wifi) => patch("shop", { wifi })} />
              <Field label="Top bar" value={shop.utility} onChange={(utility) => patch("shop", { utility })} />
              <Field label="Footer" value={shop.footer} onChange={(footer) => patch("shop", { footer })} area />
              <Field label="Legal line" value={shop.legal} onChange={(legal) => patch("shop", { legal })} area />
            </>
          )}

          {section === "home" && (
            <>
              <Field label="Small line" value={home.kicker} onChange={(kicker) => patch("home", { kicker })} />
              <Field label="Heading" value={home.title} onChange={(title) => patch("home", { title })} />
              <Field label="Heading, second line" value={home.titleEm} onChange={(titleEm) => patch("home", { titleEm })} />
              <Field label="Intro" value={home.lede} onChange={(lede) => patch("home", { lede })} area />
              <Lines label="Fact chips" items={home.facts} onChange={(facts) => patch("home", { facts })} />
              <Field label="Gold stamp" value={home.stamp} onChange={(stamp) => patch("home", { stamp })} />
              <Field label="Under the stamp" value={home.stampSub} onChange={(stampSub) => patch("home", { stampSub })} />
              <Field label="Counter heading" value={home.counterTitle} onChange={(counterTitle) => patch("home", { counterTitle })} />
              <Field label="Counter text" value={home.counterText} onChange={(counterText) => patch("home", { counterText })} area />
              <Lines label="Counter points" items={home.counterPoints} onChange={(counterPoints) => patch("home", { counterPoints })} />
              <Field label="Press heading" value={home.pressTitle} onChange={(pressTitle) => patch("home", { pressTitle })} />
              <Field label="Press text" value={home.pressText} onChange={(pressText) => patch("home", { pressText })} area />
              <Lines label="Press points" items={home.pressPoints} onChange={(pressPoints) => patch("home", { pressPoints })} />
              <Field label="Visit heading" value={visit.title} onChange={(title) => patch("visit", { title })} />
              <Field label="Visit text" value={visit.lede} onChange={(lede) => patch("visit", { lede })} area />
            </>
          )}

          {section === "services" && (
            <>
              <Field
                label="Page small line"
                value={draft.servicesIntro?.kicker}
                onChange={(kicker) => patch("servicesIntro", { kicker })}
              />
              <Field
                label="Heading"
                value={draft.servicesIntro?.title}
                onChange={(title) => patch("servicesIntro", { title })}
              />
              <Field
                label="Heading, second line"
                value={draft.servicesIntro?.titleEm}
                onChange={(titleEm) => patch("servicesIntro", { titleEm })}
              />
              <Field
                label="Intro"
                value={draft.servicesIntro?.lede}
                onChange={(lede) => patch("servicesIntro", { lede })}
                area
              />
              {services.map((item, index) => (
                <article className="desk-card" key={`service-${index}`}>
                  <div className="desk-row">
                    <strong>Service {index + 1}</strong>
                    <button type="button" onClick={() => edit({ ...draft, services: move(services, index, -1) })}>
                      Up
                    </button>
                    <button type="button" onClick={() => edit({ ...draft, services: move(services, index, 1) })}>
                      Down
                    </button>
                    <button
                      type="button"
                      onClick={() => edit({ ...draft, services: services.filter((_, i) => i !== index) })}
                    >
                      Remove
                    </button>
                  </div>
                  <Field
                    label="Code"
                    value={item.code}
                    onChange={(code) =>
                      edit({ ...draft, services: services.map((row, i) => (i === index ? { ...row, code } : row)) })
                    }
                  />
                  <Field
                    label="Name"
                    value={item.title}
                    onChange={(title) =>
                      edit({ ...draft, services: services.map((row, i) => (i === index ? { ...row, title } : row)) })
                    }
                  />
                  <Field
                    label="Summary"
                    value={item.summary}
                    area
                    onChange={(summary) =>
                      edit({ ...draft, services: services.map((row, i) => (i === index ? { ...row, summary } : row)) })
                    }
                  />
                  <Field
                    label="Price line"
                    value={item.price}
                    onChange={(price) =>
                      edit({ ...draft, services: services.map((row, i) => (i === index ? { ...row, price } : row)) })
                    }
                  />
                  <Field
                    label="Small print"
                    value={item.note}
                    onChange={(note) =>
                      edit({ ...draft, services: services.map((row, i) => (i === index ? { ...row, note } : row)) })
                    }
                  />
                  <Lines
                    label="What is included"
                    items={item.points}
                    onChange={(points) =>
                      edit({ ...draft, services: services.map((row, i) => (i === index ? { ...row, points } : row)) })
                    }
                  />
                </article>
              ))}
              <button
                type="button"
                onClick={() =>
                  edit({
                    ...draft,
                    services: [
                      ...services,
                      {
                        code: String(services.length + 1).padStart(2, "0"),
                        title: "New service",
                        summary: "",
                        points: [],
                        price: "",
                        note: "",
                      },
                    ],
                  })
                }
              >
                Add a service
              </button>
            </>
          )}

          {section === "prices" && (
            <>
              <Field label="Small line" value={draft.priceIntro?.kicker} onChange={(kicker) => patch("priceIntro", { kicker })} />
              <Field label="Heading" value={draft.priceIntro?.title} onChange={(title) => patch("priceIntro", { title })} />
              <Field
                label="Heading, second line"
                value={draft.priceIntro?.titleEm}
                onChange={(titleEm) => patch("priceIntro", { titleEm })}
              />
              <Field label="Intro" value={draft.priceIntro?.lede} onChange={(lede) => patch("priceIntro", { lede })} area />
              {groups.map((group, index) => (
                <article className="desk-card" key={group.id || index}>
                  <Field
                    label="Board name"
                    value={group.title}
                    onChange={(title) =>
                      edit({
                        ...draft,
                        priceGroups: groups.map((row, i) => (i === index ? { ...row, title } : row)),
                      })
                    }
                  />
                  <Field
                    label="Small line"
                    value={group.kicker}
                    onChange={(kicker) =>
                      edit({
                        ...draft,
                        priceGroups: groups.map((row, i) => (i === index ? { ...row, kicker } : row)),
                      })
                    }
                  />
                  <Field
                    label="Note"
                    value={group.note}
                    onChange={(note) =>
                      edit({
                        ...draft,
                        priceGroups: groups.map((row, i) => (i === index ? { ...row, note } : row)),
                      })
                    }
                  />
                  <Rows
                    label="Lines"
                    rows={group.rows}
                    onChange={(rows) =>
                      edit({
                        ...draft,
                        priceGroups: groups.map((row, i) => (i === index ? { ...row, rows } : row)),
                      })
                    }
                  />
                </article>
              ))}
            </>
          )}

          {section === "graduation" && (
            <>
              <Field label="Small line" value={grad.kicker} onChange={(kicker) => patch("graduation", { kicker })} />
              <Field label="Heading" value={grad.title} onChange={(title) => patch("graduation", { title })} />
              <Field label="Line under the heading" value={grad.line} onChange={(line) => patch("graduation", { line })} />
              <Field label="Note" value={grad.note} onChange={(note) => patch("graduation", { note })} area />
              <Lines label="What a package can include" items={grad.includes} onChange={(includes) => patch("graduation", { includes })} />
              <fieldset className="desk-lines">
                <legend>Packages</legend>
                {(grad.tiers || []).map((tier, index) => (
                  <div className="desk-row" key={`tier-${index}`}>
                    <input
                      aria-label="Package name"
                      value={tier.name || ""}
                      onChange={(event) =>
                        patch("graduation", {
                          tiers: grad.tiers.map((row, i) => (i === index ? { ...row, name: event.target.value } : row)),
                        })
                      }
                    />
                    <input
                      aria-label="Package price"
                      value={tier.price || ""}
                      onChange={(event) =>
                        patch("graduation", {
                          tiers: grad.tiers.map((row, i) => (i === index ? { ...row, price: event.target.value } : row)),
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() => patch("graduation", { tiers: grad.tiers.filter((_, i) => i !== index) })}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => patch("graduation", { tiers: [...(grad.tiers || []), { name: "", price: "" }] })}
                >
                  Add package
                </button>
              </fieldset>
            </>
          )}

          {section === "steps" && (
            <>
              {(draft.steps || []).map((step, index) => (
                <article className="desk-card" key={`step-${index}`}>
                  <Field
                    label="Number"
                    value={step.n}
                    onChange={(n) =>
                      edit({ ...draft, steps: draft.steps.map((row, i) => (i === index ? { ...row, n } : row)) })
                    }
                  />
                  <Field
                    label="Title"
                    value={step.title}
                    onChange={(title) =>
                      edit({ ...draft, steps: draft.steps.map((row, i) => (i === index ? { ...row, title } : row)) })
                    }
                  />
                  <Field
                    label="Text"
                    value={step.text}
                    area
                    onChange={(text) =>
                      edit({ ...draft, steps: draft.steps.map((row, i) => (i === index ? { ...row, text } : row)) })
                    }
                  />
                </article>
              ))}
            </>
          )}

          {section === "academy" && (
            <>
              <Field label="Small line" value={academy.kicker} onChange={(kicker) => patch("coursesIntro", { kicker })} />
              <Field label="Heading" value={academy.title} onChange={(title) => patch("coursesIntro", { title })} />
              <Field label="Heading, second line" value={academy.titleEm} onChange={(titleEm) => patch("coursesIntro", { titleEm })} />
              <Field label="Intro" value={academy.lede} onChange={(lede) => patch("coursesIntro", { lede })} area />
              <Field label="Motto" value={academy.motto} onChange={(motto) => patch("coursesIntro", { motto })} />
              <Field label="Longer motto" value={academy.mottoLong} onChange={(mottoLong) => patch("coursesIntro", { mottoLong })} />
              {(draft.courses || []).map((course, index) => (
                <article className="desk-card" key={`course-${index}`}>
                  <div className="desk-row">
                    <button
                      type="button"
                      onClick={() => edit({ ...draft, courses: draft.courses.filter((_, i) => i !== index) })}
                    >
                      Remove course
                    </button>
                  </div>
                  <Field
                    label="Course name"
                    value={course.title}
                    onChange={(title) =>
                      edit({ ...draft, courses: draft.courses.map((row, i) => (i === index ? { ...row, title } : row)) })
                    }
                  />
                  <Lines
                    label="Lessons"
                    items={course.items}
                    onChange={(items) =>
                      edit({ ...draft, courses: draft.courses.map((row, i) => (i === index ? { ...row, items } : row)) })
                    }
                  />
                </article>
              ))}
              <button
                type="button"
                onClick={() => edit({ ...draft, courses: [...(draft.courses || []), { title: "New course", items: [] }] })}
              >
                Add a course
              </button>
            </>
          )}

          {section === "resellers" && (
            <>
              <Field label="Small line" value={reseller.kicker} onChange={(kicker) => patch("reseller", { kicker })} />
              <Field label="Heading" value={reseller.title} onChange={(title) => patch("reseller", { title })} />
              <Field label="Heading, second line" value={reseller.titleEm} onChange={(titleEm) => patch("reseller", { titleEm })} />
              <Field label="Poster line" value={reseller.headline} onChange={(headline) => patch("reseller", { headline })} />
              <Field label="Intro" value={reseller.lede} onChange={(lede) => patch("reseller", { lede })} area />
              <Field label="Who it is for" value={reseller.whoTitle} onChange={(whoTitle) => patch("reseller", { whoTitle })} />
              <Lines label="Questions" items={reseller.who} onChange={(who) => patch("reseller", { who })} />
              <Lines label="How it works" items={reseller.points} onChange={(points) => patch("reseller", { points })} />
              <Lines label="What they sell" items={reseller.sells} onChange={(sells) => patch("reseller", { sells })} />
              <Lines label="What they get" items={reseller.perks} onChange={(perks) => patch("reseller", { perks })} />
            </>
          )}

          {section === "about" && (
            <>
              <Field label="Small line" value={about.kicker} onChange={(kicker) => patch("about", { kicker })} />
              <Field label="Heading" value={about.title} onChange={(title) => patch("about", { title })} />
              <Field label="Heading, second line" value={about.titleEm} onChange={(titleEm) => patch("about", { titleEm })} />
              <Field label="Quote" value={about.quote} onChange={(quote) => patch("about", { quote })} />
              <Field label="Story heading" value={about.storyTitle} onChange={(storyTitle) => patch("about", { storyTitle })} />
              <Lines label="Story" items={about.story} onChange={(story) => patch("about", { story })} />
              <Field label="Day heading" value={about.dayTitle} onChange={(dayTitle) => patch("about", { dayTitle })} />
              <Lines label="How the day is split" items={about.day} onChange={(day) => patch("about", { day })} />
              <Lines label="Equipment" items={about.equipment} onChange={(equipment) => patch("about", { equipment })} />
              <Lines label="For tenders" items={about.tender} onChange={(tender) => patch("about", { tender })} />
            </>
          )}

          {section === "work" && (
            <>
              <Lines
                label="Tabs"
                items={draft.workTabs}
                onChange={(workTabs) => edit({ ...draft, workTabs })}
              />
              <p className="fine">Keep "All" as the first tab. The pictures themselves stay in the shop folder. Change the words, or hide a job.</p>
              {(draft.gallery || []).map((shot, index) => (
                <article className="desk-card desk-shot" key={shot.src}>
                  <img src={shot.src} alt="" />
                  <Field
                    label="Title"
                    value={shot.title}
                    onChange={(title) =>
                      edit({
                        ...draft,
                        gallery: draft.gallery.map((row, i) => (i === index ? { ...row, title } : row)),
                      })
                    }
                  />
                  <label>
                    Tab
                    <select
                      value={shot.cat}
                      onChange={(event) =>
                        edit({
                          ...draft,
                          gallery: draft.gallery.map((row, i) => (i === index ? { ...row, cat: event.target.value } : row)),
                        })
                      }
                    >
                      {(draft.workTabs || []).filter((tab) => tab !== "All").map((tab) => (
                        <option key={tab}>{tab}</option>
                      ))}
                    </select>
                  </label>
                  <Field
                    label="Caption"
                    value={shot.caption}
                    area
                    onChange={(caption) =>
                      edit({
                        ...draft,
                        gallery: draft.gallery.map((row, i) => (i === index ? { ...row, caption } : row)),
                      })
                    }
                  />
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={Boolean(shot.hidden)}
                      onChange={(event) =>
                        edit({
                          ...draft,
                          gallery: draft.gallery.map((row, i) =>
                            i === index ? { ...row, hidden: event.target.checked } : row
                          ),
                        })
                      }
                    />
                    Hide this job
                  </label>
                </article>
              ))}
            </>
          )}
        </div>
      </div>
      <div className="desk-save">
        <p>{status || (dirty ? "You have unsaved changes." : "The desk matches the site.")}</p>
        <div className="hero-actions">
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => {
              edit(structuredClone(defaultSite));
              setStatus("Restored the original words. Save if you want the site to use them.");
            }}
          >
            Restore original
          </button>
          <button className="btn btn-gold" type="button" onClick={save} disabled={busy}>
            {busy ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
