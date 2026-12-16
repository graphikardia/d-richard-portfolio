"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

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
  const [active, setActive] = useState(0);
  const current = locations[active];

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
            Three locations. One connected healthcare network across Bengaluru.
          </Reveal>
        </div>

        <Reveal className="locations-layout delay-1">
          <div className="locations-list" role="tablist" aria-label="Hospital locations">
            {locations.map((loc, i) => (
              <button
                key={loc.id}
                role="tab"
                aria-selected={active === i}
                aria-controls={`loc-panel-${loc.id}`}
                id={`loc-tab-${loc.id}`}
                className={`loc-tab ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="loc-tab-num">{loc.index}</span>
                <span>
                  <h3>{loc.name}</h3>
                  <p className="loc-tab-sub">{loc.sub}</p>
                  <p className="loc-tab-addr">{loc.address}</p>
                </span>
              </button>
            ))}
          </div>

          <div className="loc-panel" role="tabpanel" id={`loc-panel-${current.id}`} aria-labelledby={`loc-tab-${current.id}`}>
            <div className="loc-panel-image" key={current.id}>
              <Image src={current.image} alt={current.alt} fill sizes="(max-width: 980px) 100vw, 58vw" priority={active === 0} />
              <div className="loc-panel-overlay" />
            </div>
            <div className="loc-panel-info">
              <div>
                <p className="loc-panel-name">{current.name}</p>
                <p className="loc-panel-addr">{current.address}</p>
                <p className="loc-panel-addr" style={{ marginTop: 10 }}><strong>Specialities:</strong> {current.specialities}</p>
                <p className="loc-panel-addr" style={{ marginTop: 6 }}><strong>Key services:</strong> {current.services}</p>
              </div>
              <a className="loc-map-btn" href={current.map} target="_blank" rel="noopener noreferrer">
                <span>Open in Maps</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
