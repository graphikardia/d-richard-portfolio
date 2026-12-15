"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#focus", label: "Focus" },
  { href: "#locations", label: "Locations" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="nav-brand" href="#top" onClick={() => setOpen(false)} aria-label="D. Richard home">
          <Image
            src="/images/even-logo-white.webp"
            alt="Even Hospital"
            width={1536}
            height={577}
            className="nav-logo"
            priority
          />
          <span className="nav-brand-divider" aria-hidden="true" />
          <span className="nav-brand-name">
            <span className="nav-brand-dot" aria-hidden="true" />
            D. Richard
          </span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`nav-links ${open ? "open" : ""}`} id="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
