"use client";

import Image from "next/image";
import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav">
        <a className="brand" href="#top" aria-label="D. Richard home" onClick={() => setOpen(false)}>
          <Image
            src="/images/even-logo2.webp"
            alt="Even Hospital logo"
            width={1536}
            height={577}
            className="brand-mark"
            priority
          />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">D. Richard</span>
        </a>

        <button
          className={`menu-toggle ${open ? "open" : ""}`}
          type="button"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>

        <ul className={`nav-links ${open ? "open" : ""}`} id="nav-links">
          <li><a className="nav-link" href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a className="nav-link" href="#locations" onClick={() => setOpen(false)}>Locations</a></li>
          <li><a className="nav-cta-link" href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </header>
  );
}
