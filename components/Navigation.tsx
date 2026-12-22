"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";

const Navigation = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const solid = scrolled || open || pathname.startsWith("/cv");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: solid ? "rgba(12, 14, 17, 0.94)" : "transparent",
        borderBottom: solid ? "1px solid var(--line)" : "none",
        backdropFilter: solid ? "blur(16px)" : "none",
      }}
    >
      <div className="wrap flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="nav-mark" aria-hidden="true">
            PN
          </span>
          <span className="text-sm font-semibold tracking-wide">{site.name}</span>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--muted)] transition hover:text-[var(--lime)]"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/cv" className="btn btn-ghost py-2">
            CV
          </Link>
        </nav>
        <button
          type="button"
          className="xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">Toggle navigation</span>
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="wrap flex min-h-[calc(100vh-72px)] flex-col gap-5 bg-[var(--bg)] pb-8 xl:hidden"
          aria-label="Mobile"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-2xl text-[var(--text)]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/cv" className="btn btn-primary w-fit" onClick={() => setOpen(false)}>
            View CV
          </Link>
        </nav>
      ) : null}
    </header>
  );
};

export default Navigation;
