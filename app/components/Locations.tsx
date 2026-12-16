"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import "./locations.css";

type Location = {
  id: string;
  index: string;
  name: string;
  sub: string;
  address: string;
  image: string;
  alt: string;
  map: string;
  specialities: string;
  services: string;
};

const locations: Location[] = [
  {
    id: "hbr",
    index: "01",
    name: "Altius Hospital, HBR Layout",
    sub: "Acquired by Even",
    address: "511, Outer Ring Road, 5th Block, HBR Layout, Bengaluru – 560043",
    image: "/images/hbr.webp",
    alt: "Altius Hospital, HBR Layout building exterior in Bengaluru",
    map: "https://maps.app.goo.gl/5NKYfcoft6kKTRTN8?g_st=ac",
    specialities:
      "Cardiology, gynaecology, orthopaedics, neurology and other multi-speciality departments (per Altius listing)",
    services:
      "3D laparoscopic surgeries, advanced gynaecology/endometriosis care, fertility/IVF treatment, maternity packages, 24x7 emergency and cardiac care with cath lab (per Altius website)",
  },
  {
    id: "indiranagar",
    index: "02",
    name: "Even Hospital, Indiranagar",
    sub: "HAL 2nd Stage",
    address: "1st Cross, 100 Feet Road, 19th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru – 560008",
    image: "/images/indranagar.webp",
    alt: "Even Hospital Indiranagar building exterior in Bengaluru",
    map: "https://maps.app.goo.gl/iA26nfw7YvaNmwBW6?g_st=ac",
    specialities:
      "Dermatology, general surgery, pulmonology, internal medicine, paediatrics, ENT, orthopaedics, gastroenterology, neurology, urology, nephrology and psychiatry (Even network specialities)",
    services:
      "Doctor consultations, diagnostics/lab support, pharmacy, physiotherapy and planned procedures. Confirm branch-specific services on enquiry.",
  },
  {
    id: "rc-road",
    index: "03",
    name: "Even Hospital, Race Course Road",
    sub: "Madhava Nagar",
    address: "No. 28, D. Devaraj Urs Road, Race Course Road, Madhava Nagar, Bengaluru – 560001",
    image: "/images/rc-road.webp",
    alt: "Even Hospital Race Course Road building exterior in Bengaluru",
    map: "https://maps.app.goo.gl/qUu6JCni7am34Lpe8",
    specialities:
      "Internal medicine, OB-GYN, paediatrics, orthopaedics, ENT, general & laparoscopic surgery, neurology/neurosurgery, gastroenterology (medical/surgical), urology, pulmonology, dermatology, nephrology, cardiology (non-interventional), plastic surgery, vascular surgery, oncology and rheumatology",
    services:
      "24/7 emergency & trauma, 24/7 pharmacy, ICU, Level 2 NICU, 24/7 lab, 24/7 radiology (CT, X-ray, ultrasound, C-arm in OT), modular OTs, physiotherapy and CSSD (per EHRC scope of services)",
  },
];

export function Locations() {
  return (
    <section className="locations" id="locations" aria-labelledby="locations-title">
      <div className="wrap">
        <div className="locations-head">
          <div>
            <Reveal as="p" className="section-index">04 / Locations</Reveal>
            <Reveal as="h2" className="locations-title" id="locations-title">
              Where we <span className="serif-italic">connect.</span>
            </Reveal>
          </div>
          <Reveal as="p" className="locations-lead delay-1">
            Three locations, each with its own care team and facilities.
          </Reveal>
        </div>

        <div
          className="locations-rail"
          role="region"
          aria-label="Hospital locations, scroll horizontally"
          tabIndex={0}
        >
          {locations.map((loc, i) => (
            <Reveal
              as="article"
              key={loc.id}
              className="loc-card"
              delay={(i + 1) * 120}
            >
              <div className="loc-card-media">
                <Image
                  src={loc.image}
                  alt={loc.alt}
                  fill
                  sizes="(max-width: 700px) 86vw, (max-width: 1100px) 60vw, 36vw"
                  priority={i === 0}
                />
                <span className="loc-card-index">{loc.index}</span>
              </div>

              <div className="loc-card-body">
                <p className="loc-card-sub">{loc.sub}</p>
                <h3>{loc.name}</h3>
                <address className="loc-card-addr">{loc.address}</address>

                <dl className="loc-facts">
                  <div>
                    <dt>Specialities</dt>
                    <dd>{loc.specialities}</dd>
                  </div>
                  <div>
                    <dt>Key services</dt>
                    <dd>{loc.services}</dd>
                  </div>
                </dl>

                <a
                  className="loc-map-btn"
                  href={loc.map}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open in maps</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="loc-scroll-hint" aria-hidden="true">
          Swipe through the locations
        </p>
      </div>
    </section>
  );
}
