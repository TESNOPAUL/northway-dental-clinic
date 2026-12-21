import { FormEvent, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bath,
  CalendarDays,
  CarFront,
  Check,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from "lucide-react";

const primaryWhatsApp = "260972912208";
const secondaryWhatsApp = "260962114705";

const services = [
  { number: "01", title: "Consultations", copy: "A clear conversation about your mouth, your options, and your next best step.", icon: Stethoscope },
  { number: "02", title: "Cleanings", copy: "Fresh, thorough care that helps keep your teeth and gums feeling their best.", icon: Sparkles },
  { number: "03", title: "Fillings & repairs", copy: "Practical treatment for everyday tooth concerns, delivered with a gentle approach.", icon: ShieldCheck },
  { number: "04", title: "Root canals", copy: "Supportive care for teeth that need relief, attention, and a chance to stay strong.", icon: HeartHandshake },
  { number: "05", title: "Crowns & bridges", copy: "Restorative options that help bring back comfort, confidence, and everyday function.", icon: ArrowUpRight },
  { number: "06", title: "Dentures & braces", copy: "Thoughtful solutions for changing smiles, from replacement teeth to alignment care.", icon: Check },
  { number: "07", title: "Teeth whitening", copy: "A brighter smile conversation, with guidance tailored to your starting point.", icon: Star },
  { number: "08", title: "Extractions", copy: "When a tooth needs to come out, expect straightforward guidance before and after.", icon: Navigation },
];

const hours = [
  ["Monday – Thursday", "8:00 AM – 5:00 PM"],
  ["Friday", "8:00 AM – 4:00 PM"],
  ["Saturday", "Not listed"],
  ["Sunday", "8:00 AM – 12:30 PM"],
];

function NorthStar({ small = false }: { small?: boolean }) {
  return (
    <span className={`north-star${small ? " north-star--small" : ""}`} aria-hidden="true">
      <span className="north-star__petal north-star__petal--top" />
      <span className="north-star__petal north-star__petal--right" />
      <span className="north-star__petal north-star__petal--bottom" />
      <span className="north-star__petal north-star__petal--left" />
      <span className="north-star__core" />
    </span>
  );
}

function WhatsAppIcon() {
  return <MessageCircle size={17} strokeWidth={2.2} aria-hidden="true" />;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const preferred = String(data.get("preferred") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const whatsappMessage = [
      "Hello Northway Dental Clinic, I would like to enquire about an appointment.",
      "",
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      email ? `Email: ${email}` : "",
      `Preferred day / time: ${preferred}`,
      `Service: ${service}`,
      message ? `Message: ${message}` : "",
    ].filter(Boolean).join("\n");

    setSubmitted(true);
    window.location.href = `https://wa.me/${primaryWhatsApp}?text=${encodeURIComponent(whatsappMessage)}`;
  };

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <div className="utility-bar__inner">
          <span><span className="utility-dot" /> Serving Mpika &amp; Muchinga Province</span>
          <span className="utility-bar__note">Appointments recommended</span>
          <a href={`https://wa.me/${primaryWhatsApp}`} target="_blank" rel="noreferrer"><WhatsAppIcon /> WhatsApp us</a>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="Northway Dental Clinic home">
            <NorthStar small />
            <span className="brand__words">
              <strong>Northway</strong>
              <span>Dental Clinic</span>
            </span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
          <nav id="site-nav" className={`site-nav${menuOpen ? " site-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#care" onClick={closeMenu}>Our care</a>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#visit" onClick={closeMenu}>Find us</a>
            <a href="#appointment" onClick={closeMenu} className="nav-cta">Make an enquiry <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero section-dark">
          <div className="hero__road hero__road--one" />
          <div className="hero__road hero__road--two" />
          <div className="container hero__inner">
            <div className="hero__copy">
              <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> Dental care in Mpika, Zambia</p>
              <h1>A healthier next step, <em>close to home.</em></h1>
              <p className="hero__lede">Thoughtful dental care for families and neighbours in Mpika — with clear guidance, gentle hands, and a team that wants you to feel at ease.</p>
              <div className="hero__actions">
                <a className="button button--coral" href="#appointment">Send an appointment enquiry <ArrowRight size={18} /></a>
                <a className="button button--ghost" href="tel:+260972912208"><Phone size={17} /> Call +260 97 291 2208</a>
              </div>
              <div className="hero__trust">
                <span><Check size={15} /> Appointments recommended</span>
                <span><Check size={15} /> Free lot / street parking</span>
              </div>
            </div>
            <div className="hero__art" aria-label="Northway Dental Clinic in Mpika" role="img">
              <div className="hero__art-orbit hero__art-orbit--outer" />
              <div className="hero__art-orbit hero__art-orbit--inner" />
              <div className="hero__art-card">
                <span className="hero__art-label">Northway / Mpika</span>
                <div className="hero__photo-frame">
                  <img className="hero__photo" src="/assets/photos/dental-consultation.jpg" alt="A dentist speaking with a patient during a consultation" />
                </div>
                <p className="hero__art-title">Here for your<br /><em>next step.</em></p>
                <div className="hero__art-rule" />
                <div className="hero__art-meta"><MapPin size={16} /> Off St Andrews Road · Great N Rd</div>
              </div>
              <div className="hero__art-stamp"><span>Care</span><span>close by</span></div>
            </div>
          </div>
          <div className="hero__bottom container">
            <a className="scroll-cue" href="#care"><span className="scroll-cue__line" /> Scroll to explore</a>
            <span className="hero__chapter">01 / 06</span>
          </div>
        </section>

        <section className="intro section-cream">
          <div className="container intro__inner">
            <div className="section-kicker"><span>01</span><span className="section-kicker__line" /><span>Our approach</span></div>
            <div className="intro__content">
              <h2>Care that starts with listening.</h2>
              <div className="intro__body">
                <p>Going to the dentist should feel like a step forward, not something you put off. At Northway, we take the time to understand what brought you in and explain what comes next in a way that makes sense.</p>
                <a className="text-link" href="#about">Meet the team <ArrowUpRight size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="care" className="services section-cream">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> What we can help with</p>
                <h2>Everyday care.<br /><em>Thoughtfully done.</em></h2>
              </div>
              <p className="section-heading__aside">From a first consultation to a brighter smile, we offer practical dental care for the moments that matter.</p>
            </div>
            <div className="care-photo-strip" aria-label="A look at thoughtful dental care">
              <figure><img src="/assets/photos/smiling-patient.jpeg" alt="Smiling patient receiving dental care" /><figcaption>Comfortable, human care</figcaption></figure>
              <figure><img src="/assets/photos/dental-office.jpg" alt="Bright dental office prepared for a patient" /><figcaption>A calm place to begin</figcaption></figure>
              <figure><img src="/assets/photos/dental-consultation.jpg" alt="Dentist and patient discussing treatment" /><figcaption>Clear next steps</figcaption></figure>
            </div>
            <div className="service-list">
              {services.map(({ number, title, copy, icon: Icon }) => (
                <article className="service-row" key={title}>
                  <span className="service-row__number">{number}</span>
                  <span className="service-row__icon"><Icon size={23} strokeWidth={1.7} /></span>
                  <div className="service-row__copy"><h3>{title}</h3><p>{copy}</p></div>
                  <span className="service-row__arrow"><ArrowUpRight size={19} /></span>
                </article>
              ))}
            </div>
            <div className="service-note"><Sparkles size={17} /><span>Not sure what you need? Start with a consultation — we will help you find the right next step.</span><a href="#appointment">Ask us on WhatsApp <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section id="about" className="about section-ink">
          <div className="about__sun" />
          <div className="container about__inner">
            <div className="about__visual">
              <span className="about__number">02</span>
              <div className="about__portrait">
                <img className="about__photo" src="/assets/photos/smiling-patient.jpeg" alt="Patient smiling in a welcoming dental clinic" />
                <div className="portrait-halo" />
                <div className="portrait-stethoscope"><Stethoscope size={47} strokeWidth={1.1} /></div>
              </div>
              <div className="about__caption"><span>Director</span><strong>Since June 2024</strong></div>
            </div>
            <div className="about__copy">
              <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> The people behind your care</p>
              <h2>A familiar face.<br /><em>A steady hand.</em></h2>
              <p className="about__lead">Northway Dental Clinic is led by <strong>Dr. James Prosper Simukonda</strong>, BDS (Copperbelt University), who believes good dentistry is equal parts skill, explanation, and kindness.</p>
              <p className="about__text">Our aim is simple: to give people in Mpika a dependable place to look after their oral health, one comfortable visit at a time.</p>
              <div className="about__signature"><span className="signature-line" /><span>James Prosper Simukonda, BDS</span></div>
            </div>
          </div>
        </section>

        <section className="feedback section-coral">
          <div className="container feedback__inner">
            <div className="feedback__mark"><NorthStar /><span>What patients<br />are saying</span></div>
            <div className="feedback__quote"><div className="stars" aria-label="5 out of 5 stars"><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /></div><blockquote>“Caring staff, painless treatment, and affordable pricing.”</blockquote><p>External Google review summary · 5/5 across 5 reviews · late 2026</p></div>
            <div className="feedback__disclaimer"><ShieldCheck size={21} /><span>Review themes are shared as an external summary, not a guarantee of any individual result.</span></div>
          </div>
        </section>

        <section id="visit" className="visit section-cream">
          <div className="container">
            <div className="section-kicker"><span>03</span><span className="section-kicker__line" /><span>Come see us</span></div>
            <div className="visit__grid">
              <div className="visit__details">
                <h2>Find your way<br /><em>to Northway.</em></h2>
                <p className="visit__address"><MapPin size={20} /><span>Plot No 1415, Off St Andrews Road<br />(Location Area, behind New Zambeef)<br />Great N Rd, Mpika 10101, Zambia</span></p>
                <a className="button button--ink" href="https://share.google/6sgbxnQqjgSEWhmcE" target="_blank" rel="noreferrer">Open Google Maps <Navigation size={17} /></a>
                <div className="access-chips"><span><CarFront size={17} /> Free parking</span><span><Bath size={17} /> Restroom available</span></div>
              </div>
              <div className="visit__hours">
                <div className="visit__hours-heading"><Clock3 size={20} /><span>Opening hours</span></div>
                <div className="hours-list">{hours.map(([day, time]) => <div className="hours-row" key={day}><span>{day}</span><strong className={time === "Not listed" ? "is-muted" : ""}>{time}</strong></div>)}</div>
                <p className="hours-note"><CalendarDays size={17} /> Appointments are recommended. Saturday hours are not listed — please confirm directly.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="appointment" className="appointment section-dark">
          <div className="appointment__road" />
          <div className="container appointment__inner">
            <div className="appointment__copy">
              <p className="eyebrow eyebrow--light"><span className="eyebrow-line" /> Your next step</p>
              <h2>Let’s make a plan<br /><em>for your smile.</em></h2>
              <p>Send us a few details and WhatsApp will open with your enquiry ready to go. Our team can confirm availability, pricing, and whether medical aid or insurance is accepted.</p>
              <div className="appointment__contact-list">
                <a href="tel:+260972912208"><Phone size={18} /><span><small>Primary line</small>+260 97 291 2208</span></a>
                <a href={`https://wa.me/${secondaryWhatsApp}`} target="_blank" rel="noreferrer"><WhatsAppIcon /><span><small>Also on WhatsApp</small>+260 96 211 4705</span></a>
                <a href="mailto:info@nw-dental.com"><Mail size={18} /><span><small>Email</small>info@nw-dental.com</span></a>
              </div>
            </div>
            <form className="appointment-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>Appointment enquiry</span><span className="form-heading__required">* Required</span></div>
              <div className="form-grid">
                <label><span>Your name <b>*</b></span><input name="name" type="text" placeholder="e.g. Miriam Phiri" required /></label>
                <label><span>Phone / WhatsApp <b>*</b></span><input name="phone" type="tel" placeholder="+260 ..." required /></label>
                <label><span>Email <small>(optional)</small></span><input name="email" type="email" placeholder="you@example.com" /></label>
                <label><span>Preferred day / time <b>*</b></span><input name="preferred" type="text" placeholder="e.g. Tuesday morning" required /></label>
                <label className="form-field--full"><span>What can we help with? <b>*</b></span><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map((service) => <option value={service.title} key={service.title}>{service.title}</option>)}</select></label>
                <label className="form-field--full"><span>Anything you would like us to know? <small>(optional)</small></span><textarea name="message" rows={3} placeholder="Tell us a little about what you need..." /></label>
              </div>
              <button className="button button--coral button--full" type="submit"><WhatsAppIcon /> Open WhatsApp with my enquiry <ArrowUpRight size={17} /></button>
              <p className="form-footnote"><ShieldCheck size={14} /> Your details are used to prepare your WhatsApp message — Northway does not store this form.</p>
              {submitted && <p className="form-status" role="status">Your enquiry is ready — WhatsApp should open in a moment.</p>}
            </form>
          </div>
        </section>

        <section className="final-cta section-coral">
          <div className="container final-cta__inner"><NorthStar small /><p>Good care should feel close to home.</p><a href="#appointment">Start a conversation <ArrowRight size={18} /></a></div>
        </section>
      </main>

      <footer className="site-footer section-ink">
        <div className="container site-footer__top">
          <a className="brand brand--footer" href="#top"><NorthStar small /><span className="brand__words"><strong>Northway</strong><span>Dental Clinic</span></span></a>
          <div className="footer__links"><a href="https://www.facebook.com/search/top?q=Northway%20Dental%20Clinic" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={14} /></a><a href="https://share.google/6sgbxnQqjgSEWhmcE" target="_blank" rel="noreferrer">Google Maps <ArrowUpRight size={14} /></a><a href="mailto:info@nw-dental.com">Email us <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="container site-footer__bottom"><p>© {new Date().getFullYear()} Northway Dental Clinic · Mpika, Zambia</p><p>Pricing and medical aid / insurance acceptance should be confirmed directly.</p><p>Photos: <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a> and <a href="https://www.pexels.com" target="_blank" rel="noreferrer">Pexels</a> · free-source images.</p></div>
      </footer>
    </div>
  );
}
