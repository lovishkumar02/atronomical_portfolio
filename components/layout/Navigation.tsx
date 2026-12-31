"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/site";

function HomeLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      className="brand"
      onClick={onClick}
      aria-label="Mission Control home"
    >
      <span className="orbit-emblem" aria-hidden="true" />
      {siteConfig.siteName}
    </Link>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = document.querySelectorAll<HTMLElement>("main section[id]");
    function updateSection() {
      const offset = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset + 16)
          current = section.id;
      }
      setActiveSection(current);
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnResize() {
      if (desktop.matches) menu.current?.close();
    }
    desktop.addEventListener("change", closeOnResize);
    return () => desktop.removeEventListener("change", closeOnResize);
  }, []);

  function closeMenu() {
    menu.current?.close();
  }

  function destinations(mobile: boolean) {
    return siteConfig.navigation.map(({ label, href, section }) => {
      const active = section
        ? (pathname === "/" && activeSection === section) ||
          (section === "about" && pathname === "/about") ||
          (section === "domains" && pathname.startsWith("/domains/"))
        : pathname === href ||
          pathname.startsWith(href + "/") ||
          (pathname === "/" && href === `/${activeSection}`);
      return (
        <Link
          key={href}
          href={href}
          aria-current={
            active ? (pathname === "/" ? "location" : "page") : undefined
          }
          onClick={mobile ? closeMenu : undefined}
        >
          {label}
        </Link>
      );
    });
  }

  return (
    <header className="site-header">
      <div className="nav-bar">
        <HomeLink />
        <nav className="desktop-links" aria-label="Main">
          {destinations(false)}
        </nav>
        <button
          className="menu-toggle"
          aria-controls="mobile-menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={(event) => {
            event.currentTarget.focus();
            menu.current?.showModal();
            setOpen(true);
          }}
        >
          Menu <span aria-hidden="true">☰</span>
        </button>
      </div>
      <dialog
        ref={menu}
        id="mobile-menu"
        aria-label="Navigation"
        onClose={() => setOpen(false)}
      >
        <div className="nav-bar">
          <button className="menu-toggle order-last" onClick={closeMenu}>
            Close <span aria-hidden="true">×</span>
          </button>
          <HomeLink onClick={closeMenu} />
        </div>
        <nav className="mobile-links" aria-label="Mobile">
          {destinations(true)}
        </nav>
      </dialog>
    </header>
  );
}
