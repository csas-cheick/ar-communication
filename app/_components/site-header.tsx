"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, whatsapp } from "./content";
import { Logo } from "./logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    // Le panneau se ferme si le focus clavier passe à la page derrière lui.
    const onFocus = (event: FocusEvent) => {
      const target = event.target as Node;
      if (menu.current?.contains(target) || toggle.current?.contains(target))
        return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href="#accueil" aria-label="AR Communication, accueil">
          <Logo />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          {open ? "Fermer" : "Menu"}
        </button>
        {open && (
          <div className="menu-backdrop" onClick={() => setOpen(false)} />
        )}
        <nav
          ref={menu}
          id="menu"
          className={open ? "site-nav is-open" : "site-nav"}
          aria-label="Navigation principale"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            className="button button--green"
            href={whatsapp()}
            target="_blank"
            rel="noreferrer"
          >
            Écrire sur WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
