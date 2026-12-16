import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "./components/SiteHeader";
import { Reveal } from "./components/Reveal";
import { Locations } from "./components/Locations";
import { HeroNetwork } from "./components/HeroNetwork";

const focusItems = [
  {
    num: "01",
    title: "Marketing planning",
    text: "Annual and quarterly roadmaps aligned with department revenue targets, with budgets across digital, offline, and events.",
  },
  {
    num: "02",
    title: "Team and agencies",
    text: "Mentoring marketing executives and field teams, while managing PR, digital, media, and healthcare influencer partners.",
  },
  {
    num: "03",
    title: "Corporate partnerships",
    text: "Corporate tie-ups for wellness programs, executive health checkups, and telemedicine, with support for TPA and insurance empanelment.",
  },
  {
    num: "04",
    title: "Doctor referral networks",
    text: "Outreach to GPs, nursing homes, and diagnostic centres, supported by CME seminars and doctor meetups.",
  },
  {
    num: "05",
    title: "Patient acquisition",
    text: "Lead follow-up with front office and call centre teams, plus community health camps across Bengaluru.",
  },
];

function CircleType() {
  return (
    <svg className="hero-circle-type" viewBox="0 0 320 320" aria-hidden="true">
      <defs>
        <path id="circlePath" d="M 160, 160 m -120, 0 a 120,120 0 1,1 240,0 a 120,120 0 1,1 -240,0" />
      </defs>
      <circle cx="160" cy="160" r="120" fill="none" stroke="currentColor" strokeOpacity="0.25" />
      <circle cx="160" cy="160" r="86" fill="none" stroke="currentColor" strokeOpacity="0.12" />
      <text fontSize="14" letterSpacing="8" fill="currentColor">
        <textPath href="#circlePath">STRATEGIC IMPACT  •  HEALTHCARE MARKETING  •  </textPath>
      </text>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="hero" aria-label="Introduction">
          <HeroNetwork />
          <div className="hero-grid">
            <div className="hero-left">
              <Reveal as="p" className="hero-eyebrow">
                <span className="hero-eyebrow-line" aria-hidden="true" />
                Healthcare &nbsp;|&nbsp; Branding &nbsp;|&nbsp; Marketing
              </Reveal>

              <Reveal as="h1" className="hero-headline delay-1">
                <span>Building</span>
                <span>brands.</span>
                <span className="line-mint">Shaping</span>
                <span>impact.</span>
              </Reveal>

              <Reveal className="hero-meta-row delay-2">
                <div className="hero-name-block">
                  <p className="name">D. Richard</p>
                  <p className="role">Senior Marketing Manager</p>
                </div>
                <p className="hero-intro">
                  Healthcare marketing across planning, partnerships, and <em>patient outreach</em> in Bengaluru.
                </p>
              </Reveal>
            </div>

            <div className="hero-right">
              <Reveal className="hero-portrait-wrap delay-1">
                <div className="hero-portrait-frame" aria-hidden="true" />
                <div className="hero-portrait-overlay" aria-hidden="true" />
                <Image
                  src="/images/d-richard.webp"
                  alt="Portrait of D. Richard, Senior Marketing Manager"
                  fill
                  priority
                  sizes="(max-width: 1100px) 100vw, 46vw"
                  className="hero-portrait"
                />
                <CircleType />
                <div className="hero-floating">
                  <span className="hero-floating-label">Based in</span>
                  <span className="hero-floating-value">Bengaluru, India</span>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="hero-scroll" aria-hidden="true">
            <span className="hero-scroll-line" />
            <span>Scroll</span>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} style={{ display: "contents" }}>
                <span>Marketing Planning</span>
                <span className="star">•</span>
                <span>Corporate Partnerships</span>
                <span className="star">•</span>
                <span>Doctor Referrals</span>
                <span className="star">•</span>
                <span>Patient Outreach</span>
                <span className="star">•</span>
                <span>Even Hospital, Bengaluru</span>
                <span className="star">•</span>
              </span>
            ))}
          </div>
        </div>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div>
              <Reveal as="p" className="section-index">01 / About</Reveal>
              <Reveal as="h2" className="about-statement" id="about-title">
                Clear plans. Strong partnerships. <span className="serif-italic">Better reach.</span>
              </Reveal>
            </div>
            <div className="about-right">
              <Reveal as="p" className="about-lead delay-1">
                <strong>D. Richard</strong> is a Senior Marketing Manager at Even Hospital, Bengaluru. He leads marketing planning, team coordination, and partnerships that support hospital growth.
              </Reveal>
              <Reveal as="p" className="about-body delay-2">
                His work covers annual marketing roadmaps, corporate tie-ups, doctor referral networks, and lead follow-up with front office and call centre teams. He also oversees community health camps across Bengaluru.
              </Reveal>
              <Reveal className="about-signature delay-2">
                <span className="about-sig-mark" aria-hidden="true">Mr.</span>
                <div className="about-sig-meta">
                  <strong>D. Richard</strong>
                  <span>Senior Marketing Manager &middot; Even Hospital, Bengaluru</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="focus" id="focus" aria-labelledby="focus-title">
          <div className="wrap">
            <div className="focus-head">
              <div>
                <Reveal as="p" className="section-index" style={{ color: "rgba(241,239,232,0.56)" }}>02 / Focus</Reveal>
                <Reveal as="h2" className="focus-title" id="focus-title">
                  The work<br /><span className="mint">that matters.</span>
                </Reveal>
              </div>
              <Reveal as="p" className="focus-lead delay-1">
                The areas he manages across hospital marketing and patient outreach.
              </Reveal>
            </div>
          </div>

          <div className="wrap">
            <div className="focus-list">
              {focusItems.map((item, i) => (
                <Reveal key={item.num} className={`focus-item delay-${i}`}>
                  <span className="focus-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="focus-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
          <div style={{ height: "72px" }} />
        </section>

        <Locations />

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact-grid">
            <div>
              <Reveal as="p" className="section-index" style={{ color: "rgba(241,239,232,0.56)" }}>05 / Contact</Reveal>
              <Reveal as="h2" className="contact-title" id="contact-title">
                Have an idea?<br /><span className="mint">Let&apos;s make it matter.</span>
              </Reveal>
              <Reveal as="p" className="contact-lead delay-1">
                For professional enquiries and partnerships.
              </Reveal>
              <Reveal className="contact-person delay-2">
                <p className="name">D. Richard</p>
                <p className="role">Senior Marketing Manager</p>
              </Reveal>
            </div>

            <Reveal className="contact-right delay-1">
              <span className="contact-phone-label">Phone</span>
              <a className="contact-phone" href="tel:+918892597571">+91 88925 97571</a>
              <div>
                <a className="contact-cta" href="tel:+918892597571">
                  <span>Let&apos;s connect</span>
                  <ArrowUpRight />
                </a>
              </div>
              <p className="contact-note">
                Even Hospital &middot; Bengaluru, Karnataka<br />
                <span style={{ color: "rgba(241,239,232,0.38)" }}>Commission details shared on enquiry.</span>
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <a
        className="whatsapp-float"
        href="https://wa.me/918892597571?text=Hi%20Mr.%20Richard%2C%20I%20would%20like%20to%20start%20a%20discussion."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact on WhatsApp"
      >
        <span className="whatsapp-float-dot" aria-hidden="true" />
        <span>Contact me / Let&apos;s discuss</span>
      </a>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p className="footer-left"><strong>D. Richard</strong> &nbsp;/&nbsp; Senior Marketing Manager &nbsp;/&nbsp; Even Hospital, Bengaluru</p>
          <div className="footer-right">
            <a href="#about">About</a>
            <a href="#locations">Locations</a>
            <a href="tel:+918892597571">Call</a>
          </div>
        </div>
      </footer>
    </>
  );
}
