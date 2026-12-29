"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <Image src="/brand/oasis-logo.png" alt="Oasis Investment Sales" width={48} height={48} priority />
          <span>{site.name}</span>
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav open" : "nav"} aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link className="btn btn-primary menu-cta" href="/sell-your-facility" onClick={() => setOpen(false)}>
            Request a value opinion
          </Link>
        </nav>
        <div className="nav-cta">
          <Link className="btn btn-primary" href="/sell-your-facility">
            Request a value opinion
          </Link>
        </div>
      </div>
    </header>
  );
}
