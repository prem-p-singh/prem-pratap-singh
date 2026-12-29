"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { exploreNavigation, primaryNavigation } from "@/profile/navigation";

export default function FloatingNavWrapper() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const exploreMenuRef = useRef<HTMLDivElement>(null);
  const exploreButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const closeMobileMenu = () => setMobileOpen(false);

  const current = (link: string) => {
    if (link === "/#programs" && pathname.startsWith("/research")) return "page";
    if (link.startsWith("/#")) return undefined;
    return pathname === link || pathname.startsWith(`${link}/`) ? "page" : undefined;
  };

  const exploreActive =
    pathname.startsWith("/gallery") ||
    pathname.startsWith("/journey") ||
    pathname.startsWith("/research");

  useEffect(() => {
    const sentinel = document.createElement("div");
    sentinel.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none;";
    document.body.prepend(sentinel);
    const observer = new IntersectionObserver((entries) => {
      setScrolled(!entries[0].isIntersecting);
    });
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      sentinel.remove();
    };
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!exploreMenuRef.current?.contains(target)) setExploreOpen(false);
      if (
        !headerRef.current?.contains(target) &&
        !mobileMenuRef.current?.contains(target)
      ) {
        setMobileOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const exploreWasOpen =
        exploreButtonRef.current?.getAttribute("aria-expanded") === "true";
      const mobileWasOpen =
        mobileButtonRef.current?.getAttribute("aria-expanded") === "true";
      setExploreOpen(false);
      setMobileOpen(false);
      if (exploreWasOpen) exploreButtonRef.current?.focus();
      else if (mobileWasOpen) mobileButtonRef.current?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-[300] h-[60px] border-b backdrop-blur-md transition-colors duration-200 ${
          scrolled
            ? "border-[var(--color-rule-strong)] bg-[#0a0b0d]/95"
            : "border-rule bg-[#0a0b0d]/80"
        }`}
      >
        <div className="shell flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-3 text-ink no-underline"
            aria-label="Prem Pratap Singh, home"
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={24}
              height={24}
              className="size-6 opacity-90"
              priority
            />
            <span className="text-[14.5px] font-bold uppercase tracking-[0.04em] leading-none">
              Prem Pratap Singh
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {primaryNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                aria-current={current(item.link)}
                className="nav-rail-link"
              >
                {item.name}
              </Link>
            ))}

            <div ref={exploreMenuRef} className="relative">
              <button
                ref={exploreButtonRef}
                type="button"
                onClick={() => setExploreOpen((open) => !open)}
                aria-current={exploreActive ? "page" : undefined}
                className="nav-rail-link flex items-center gap-1"
                aria-haspopup="menu"
                aria-expanded={exploreOpen}
                aria-controls="desktop-explore-menu"
              >
                Explore
                <ChevronDown
                  className={`size-3.5 transition-transform duration-200 ${
                    exploreOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {exploreOpen && (
                <div
                  id="desktop-explore-menu"
                  className="absolute right-0 top-full z-20 w-72 pt-4"
                >
                  <div
                    className="border border-[var(--color-rule-strong)] bg-[#101216] p-1"
                    role="menu"
                    aria-label="Explore more"
                  >
                    {exploreNavigation.map((item) => (
                      <Link
                        key={item.name}
                        href={item.link}
                        role="menuitem"
                        aria-current={current(item.link)}
                        onClick={() => setExploreOpen(false)}
                        className="block border-b border-rule px-3.5 py-2.5 no-underline last:border-b-0 hover:bg-paper-3 aria-[current=page]:bg-paper-3"
                      >
                        <span className="block text-[13.5px] font-semibold text-ink">
                          {item.name}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-muted">
                          {item.detail}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link href="/cv" className="btn-frame btn-sm hidden sm:inline-flex">
              CV [PDF]
            </Link>
            <button
              ref={mobileButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="flex size-9 items-center justify-center border border-[var(--color-rule-strong)] bg-transparent text-ink hover:bg-paper-3 lg:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          ref={mobileMenuRef}
          className="fixed inset-x-0 top-[60px] z-[300] border-b border-[var(--color-rule-strong)] bg-[#0a0b0d] px-6 pb-6 pt-2 shadow-2xl lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain"
          >
            {primaryNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                aria-current={current(item.link)}
                onClick={closeMobileMenu}
                className="flex min-h-12 items-baseline justify-between border-b border-rule py-3 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-ink no-underline"
              >
                {item.name}
              </Link>
            ))}
            {exploreNavigation.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                aria-current={current(item.link)}
                onClick={closeMobileMenu}
                className="flex min-h-12 items-baseline justify-between gap-4 border-b border-rule py-3 text-[13.5px] font-semibold uppercase tracking-[0.04em] text-ink-2 no-underline"
              >
                <span>{item.name}</span>
                <span className="text-[12px] font-normal normal-case tracking-normal text-muted">
                  {item.detail}
                </span>
              </Link>
            ))}
            <div className="mt-4 flex gap-3">
              <Link href="/cv" onClick={closeMobileMenu} className="btn-primary btn-sm flex-1">
                <span>CV [PDF]</span>
              </Link>
              <Link href="/#contact" onClick={closeMobileMenu} className="btn-frame btn-sm flex-1">
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
