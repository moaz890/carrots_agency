"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig, type NavItem } from "@/lib/site.config";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/* ─── Icons (inline SVG to avoid dependency) ───────────────── */
function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

/* ─── Desktop dropdown item ────────────────────────────────── */
function DropdownItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = item.children
    ? item.children.some((c) => pathname.startsWith(c.href))
    : pathname === item.href;

  return (
    <div ref={ref} className="relative">
      <button
        id={`nav-services-trigger`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex items-center gap-1 text-sm font-medium transition-colors duration-150 py-1",
          isActive ? "text-primary" : "text-neutral-300 hover:text-white"
        )}
      >
        {item.label}
        <ChevronDownIcon
          className={cn(
            "w-3.5 h-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 rounded-xl bg-white border border-neutral-200 shadow-xl overflow-hidden z-50"
        >
          <div className="py-1">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center px-4 py-2.5 text-sm transition-colors duration-150",
                  pathname.startsWith(child.href)
                    ? "text-primary font-medium bg-primary/5"
                    : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
                )}
              >
                {child.label}
              </Link>
            ))}
          </div>

          {/* Orange accent strip at bottom of dropdown */}
          <div className="h-0.5 bg-primary" />
        </div>
      )}
    </div>
  );
}

/* ─── Desktop nav link ──────────────────────────────────────── */
function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

  return (
    <Link
      href={item.href}
      className={cn(
        "text-sm font-medium transition-colors duration-150 py-1",
        isActive ? "text-primary" : "text-neutral-300 hover:text-white"
      )}
    >
      {item.label}
    </Link>
  );
}

/* ─── Main Navbar ───────────────────────────────────────────── */
export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  // Scroll shadow effect
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  return (
    <header
      id="navbar"
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        "bg-neutral-900 border-b border-neutral-800",
        scrolled && "shadow-lg shadow-black/20"
      )}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Carrots Agency Home">
          <div className="relative w-8 h-8 rounded-md overflow-hidden">
            <Image
              src={siteConfig.assets.logo}
              alt="Carrots Agency logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-white font-bold text-base tracking-tight hidden sm:block">
            <span className="text-primary">Carrots</span> Agency
          </span>
        </Link>

        {/* ── Desktop Nav ── */}
        <div className="hidden lg:flex items-center gap-7">
          {siteConfig.nav.map((item) =>
            item.children ? (
              <DropdownItem key={item.label} item={item} pathname={pathname} />
            ) : (
              <NavLink key={item.href} item={item} pathname={pathname} />
            )
          )}
        </div>

        {/* ── Desktop CTA ── */}
        <div className="hidden lg:flex">
          <Button href="/book-consultation" variant="primary" size="sm">
            Book Free Consultation
          </Button>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          id="navbar-mobile-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
        >
          {mobileOpen ? (
            <CloseIcon className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>
      </nav>

      {/* ── Mobile Menu ── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Mobile navigation"
        className={cn(
          "lg:hidden border-t border-neutral-800 bg-neutral-900 overflow-hidden transition-all duration-300",
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
          {siteConfig.nav.map((item) => {
            if (item.children) {
              return (
                <div key={item.label}>
                  <button
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((o) => !o)}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors"
                  >
                    {item.label}
                    <ChevronDownIcon
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        mobileServicesOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {mobileServicesOpen && (
                    <div className="ml-3 mt-1 flex flex-col gap-0.5 border-l-2 border-primary/30 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "px-3 py-2 rounded-lg text-sm transition-colors",
                            pathname.startsWith(child.href)
                              ? "text-primary font-medium"
                              : "text-neutral-400 hover:text-white"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-primary bg-primary/10"
                    : "text-neutral-300 hover:bg-neutral-800 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* CTA in mobile menu */}
          <div className="mt-3 pt-3 border-t border-neutral-800">
            <Button href="/book-consultation" variant="primary" className="w-full justify-center">
              Book Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
