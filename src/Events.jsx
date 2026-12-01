import { useState } from "react";
import Botanical from "./Botanical.jsx";
import CafePhoto from "./CafePhoto.jsx";
import { cafeInfo } from "./menuData.js";
import "./events.css";

const OCCASIONS = [
  "Geburtstag",
  "Familienfest",
  "Teamevent / Firmenfeier",
  "Catering",
  "Etwas anderes",
];

const formatDate = (iso) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
};

// No mail server behind the site: the form composes the enquiry and opens
// the visitor's mail app, addressed to the café.
export function buildEnquiryMailto(form, email) {
  const date = formatDate(form.date);
  const subject = `Anfrage: ${form.occasion}${date ? ` am ${date}` : ""}`;
  const body = [
    "Hallo liebes House-Adell-Team,",
    "",
    form.message.trim() || "ich würde gerne eine Veranstaltung bei euch planen.",
    "",
    `Anlass: ${form.occasion}`,
    `Wunschdatum: ${date || "noch offen"}`,
    `Personen: ${form.guests || "noch offen"}`,
    "",
    "Viele Grüße",
    form.name.trim(),
  ].join("\r\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function EventEnquiry() {
  const [form, setForm] = useState({
    name: "",
    occasion: OCCASIONS[0],
    date: "",
    guests: "",
    message: "",
  });
  const set = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));
  const today = new Date().toISOString().slice(0, 10);

  const submit = (event) => {
    event.preventDefault();
    window.location.href = buildEnquiryMailto(form, cafeInfo.email);
  };

  return (
    <form className="events-form" onSubmit={submit}>
      <div className="events-form-grid">
        <label className="events-field">
          <span>Dein Name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={set("name")}
          />
        </label>
        <label className="events-field">
          <span>Anlass</span>
          <select name="occasion" value={form.occasion} onChange={set("occasion")}>
            {OCCASIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="events-field">
          <span>Wunschdatum</span>
          <input type="date" name="date" min={today} value={form.date} onChange={set("date")} />
        </label>
        <label className="events-field">
          <span>Personen</span>
          <input
            type="number"
            name="guests"
            inputMode="numeric"
            min="1"
            max="200"
            placeholder="z. B. 20"
            value={form.guests}
            onChange={set("guests")}
          />
        </label>
        <label className="events-field events-field-wide">
          <span>Erzähl uns von deiner Idee</span>
          <textarea
            name="message"
            rows="4"
            placeholder="Was feierst du, was wünschst du dir zum Essen?"
            value={form.message}
            onChange={set("message")}
          />
        </label>
      </div>
      <button type="submit" className="button events-send">
        Anfrage per E-Mail senden
      </button>
      <p className="events-form-note">
        Öffnet dein E-Mail-Programm mit deiner fertigen Anfrage. Oder schreib
        direkt an <a href={`mailto:${cafeInfo.email}`}>{cafeInfo.email}</a>.
      </p>
    </form>
  );
}

export default function Events() {
  return (
    <section
      className="events-section"
      id="feiern"
      aria-labelledby="events-title"
    >
      <div className="events-layout wrap">
        <div className="events-photo">
          <CafePhoto
            name="lange-tafel"
            alt="Die lange Holztafel mit türkisen Stühlen unter gläsernen Pendelleuchten im House Adell"
            width={1080}
            height={1440}
            sizes="(max-width: 700px) 94vw, (max-width: 1400px) 44vw, 560px"
          />
        </div>
        <div className="events-copy">
          <p className="events-service">Veranstaltungen & Catering</p>
          <h2 id="events-title" className="script-heading">
            <span className="script-ink">
              Dein Anlass.
              <br />
              Unser Adell.
            </span>
          </h2>
          <p className="events-invitation serif">
            Bring deine Lieblingsmenschen mit.
          </p>
          <p className="events-description">
            Ob Geburtstag, Familienfest oder eine schöne Zeit mit deinem Team:
            Das House Adell kannst du für deine Veranstaltung mieten. Auch dein
            Catering planen wir gerne mit dir.
          </p>
          <p className="events-description">
            Schreib uns kurz, was du vorhast. Gemeinsam besprechen wir deinen
            Wunschtermin, die Gästezahl und das passende Essen. Wir freuen uns
            auf dich!
          </p>
          <EventEnquiry />
          <div className="events-contact">
            <p className="events-contact-label">Lieber telefonieren?</p>
            <a
              className="events-phone"
              href={cafeInfo.telephoneHref}
              aria-label={`Veranstaltung oder Catering telefonisch anfragen: ${cafeInfo.telephone}`}
            >
              {cafeInfo.telephone}
            </a>
          </div>
          <Botanical side="right" className="botanical-events" />
        </div>
      </div>
    </section>
  );
}
