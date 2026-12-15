import Image from "next/image";
import { SiteHeader } from "./components/SiteHeader";
import { Reveal } from "./components/Reveal";

const locations = [
  {
    index: "01 / EHBR",
    name: "Altius Hospital, HBR Layout",
    sub: "Acquired by Even",
    address:
      "511, Outer Ring Road, 5th Block, HBR Layout, Bengaluru – 560043",
    image: "/images/hbr.webp",
    alt: "Altius Hospital, HBR Layout building exterior",
    map: "https://maps.app.goo.gl/5NKYfcoft6kKTRTN8?g_st=ac",
    badge: "HBR Layout",
  },
  {
    index: "02 / Even Hospital",
    name: "Indiranagar",
    sub: "HAL 2nd Stage",
    address:
      "1st Cross, 100 Feet Road, 19th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru – 560008",
    image: "/images/indranagar.webp",
    alt: "Even Hospital, Indiranagar building exterior",
    map: "https://maps.app.goo.gl/iA26nfw7YvaNmwBW6?g_st=ac",
    badge: "Indiranagar",
  },
  {
    index: "03 / Even Hospital",
    name: "Race Course Road",
    sub: "Madhava Nagar",
    address:
      "No. 28, D. Devaraj Urs Road, Race Course Road, Madhava Nagar, Bengaluru – 560001",
    image: "/images/rc-road.webp",
    alt: "Even Hospital, Race Course Road building exterior",
    map: "https://maps.app.goo.gl/qUu6JCni7am34Lpe8",
    badge: "Race Course Road",
  },
];

const focus = [
  {
    title: "Brand strategy",
    text: "Defining a clear direction that keeps the brand message focused and meaningful.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
  },
  {
    title: "Creative direction",
    text: "Shaping communication that feels confident, polished, and true to the brand.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    title: "Marketing communication",
    text: "Delivering messages that connect with people and represent the organisation with care.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="hero" aria-label="Introduction">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-copy">
              <Reveal className="eyebrow" as="p">Even Hospital &middot; Bengaluru</Reveal>
              <Reveal className="delay-1" as="h1">
                <span className="hero-name">D. Richard</span>
              </Reveal>
              <Reveal className="hero-role delay-1" as="p">Senior Marketing Manager</Reveal>
              <Reveal className="hero-tagline delay-2" as="p">
                Strategic thinking. Creative execution. <em>Stronger brand presence.</em>
              </Reveal>
              <Reveal className="hero-assoc delay-2" as="p">
                Associated with Even Hospital
              </Reveal>
              <Reveal className="hero-actions delay-3">
                <a className="btn btn-primary" href="#contact">Contact</a>
                <a className="btn btn-outline-light btn-arrow" href="#locations">Explore locations</a>
              </Reveal>
            </div>

            <Reveal className="hero-visual delay-1">
              <div className="hero-frame" aria-hidden="true" />
              <div className="hero-portrait-wrap">
                <Image
                  src="/images/d-richard.webp"
                  alt="Portrait of D. Richard, Senior Marketing Manager"
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 45vw"
                  className="hero-portrait"
                />
              </div>
              <div className="hero-nameplate" aria-hidden="true">
                <strong>D. Richard</strong>
                <span>Senior Marketing Manager</span>
              </div>
            </Reveal>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <span className="hero-scroll-line" />
            <span>Scroll</span>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <div className="wrap about-grid">
            <div>
              <Reveal className="section-label eyebrow-dark" as="p">About</Reveal>
              <Reveal as="h2" className="section-heading" >
                <span id="about-heading">A strategic approach to <span className="muted">healthcare marketing.</span></span>
              </Reveal>
              <Reveal className="about-lead delay-1" as="p">
                <strong>D. Richard</strong> is a Senior Marketing Manager associated with Even Hospital, Bengaluru. His work brings together clear strategy and thoughtful communication to build a stronger, more trusted healthcare brand presence.
              </Reveal>
            </div>
            <Reveal className="about-aside delay-1">
              <p className="about-statement">Building visibility through clear, considered brand work.</p>
              <p className="about-body">
                From brand direction to on-ground marketing communication, the focus is on presenting Even Hospital with clarity, consistency, and confidence across every touchpoint.
              </p>
              <div className="about-points">
                <div className="about-point">
                  <span className="about-point-num">01</span>
                  <div>
                    <h3>Strategic clarity</h3>
                    <p>Marketing decisions shaped around purpose, audience, and a clear brand direction.</p>
                  </div>
                </div>
                <div className="about-point">
                  <span className="about-point-num">02</span>
                  <div>
                    <h3>Consistent presence</h3>
                    <p>Communication that reflects the values and professionalism of Even Hospital.</p>
                  </div>
                </div>
                <div className="about-point">
                  <span className="about-point-num">03</span>
                  <div>
                    <h3>Professional connection</h3>
                    <p>A reliable point of contact for enquiries, collaborations, and marketing coordination.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="locations" id="locations" aria-labelledby="locations-heading">
          <div className="wrap">
            <div className="locations-head">
              <div>
                <Reveal className="section-label eyebrow-dark" as="p">Locations</Reveal>
                <Reveal as="h2" className="section-heading">
                  <span id="locations-heading">Find us across <span className="muted">Bengaluru.</span></span>
                </Reveal>
                <Reveal className="section-intro delay-1" as="p">
                  Three Even Hospital locations across the city, each ready to welcome you.
                </Reveal>
              </div>
              <Reveal className="locations-note" as="p">Bengaluru, Karnataka</Reveal>
            </div>

            <div className="location-grid">
              {locations.map((loc, i) => (
                <Reveal key={loc.name} className={`location-card delay-${i}`} as="article">
                  <div className="location-photo">
                    <span className="location-photo-badge">{loc.badge}</span>
                    <Image
                      src={loc.image}
                      alt={loc.alt}
                      fill
                      sizes="(max-width: 980px) 100vw, 33vw"
                    />
                  </div>
                  <div className="location-body">
                    <p className="location-index">{loc.index}</p>
                    <h3 className="location-name">{loc.name}</h3>
                    <p className="location-sub">{loc.sub}</p>
                    <p className="location-address">{loc.address}</p>
                    <a className="btn btn-outline-dark btn-arrow location-action" href={loc.map} target="_blank" rel="noopener noreferrer">
                      View on Maps
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="approach" aria-labelledby="approach-heading">
          <div className="wrap">
            <div className="approach-head">
              <Reveal className="section-label eyebrow-dark" as="p">The approach</Reveal>
              <Reveal as="h2" className="section-heading">
                <span id="approach-heading">Focused work. <span className="muted">Clear communication.</span></span>
              </Reveal>
              <Reveal className="section-intro delay-1" as="p">
                A professional focus on the work that shapes how a healthcare brand is seen and understood.
              </Reveal>
            </div>
            <div className="approach-grid">
              {focus.map((item, i) => (
                <Reveal key={item.title} className={`approach-item delay-${i}`}>
                  <div className="approach-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <div className="contact-ring contact-ring-a" aria-hidden="true" />
          <div className="contact-ring contact-ring-b" aria-hidden="true" />
          <div className="wrap contact-grid">
            <div>
              <Reveal className="section-label" as="p">Contact</Reveal>
              <Reveal as="h2" className="contact-heading">
                <span id="contact-heading">Let&apos;s connect.</span>
              </Reveal>
              <Reveal className="contact-lead delay-1" as="p">
                For professional enquiries, collaborations, and marketing coordination, reach out directly.
              </Reveal>
            </div>
            <Reveal className="contact-card delay-1">
              <div className="contact-person">
                <p className="contact-person-name">D. Richard</p>
                <p className="contact-person-role">Senior Marketing Manager</p>
              </div>
              <span className="contact-label">Phone</span>
              <a className="contact-phone" href="tel:+918892597571">+91 88925 97571</a>
              <div className="contact-actions">
                <a className="btn btn-primary" href="tel:+918892597571">Call now</a>
                <a className="btn btn-outline-light" href="https://wa.me/918892597571" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
              <p className="contact-note">Even Hospital &middot; Bengaluru, Karnataka</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Image src="/images/even-logo2.webp" alt="Even Hospital" width={1536} height={577} className="footer-mark" />
            <p className="footer-copy">
              D. Richard <span>|</span> Senior Marketing Manager <span>|</span> Even Hospital, Bengaluru
            </p>
          </div>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#locations">Locations</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
