"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { useDismiss } from "@/lib/useDismiss";

interface MarketingMobileMenuProps {
  links: { href: string; label: string }[];
  /** Shown as an extra link on the narrowest screens, where the header has no room for it. */
  signIn?: { href: string; label: string };
  openLabel: string;
  closeLabel: string;
}

/**
 * Menu button (three lines) for the public header on small screens.
 * Opens a panel under the header with the main links and the language picker.
 * Closes on a link tap, outside tap or Escape. Hidden from lg up, where the header shows the links.
 */
export function MarketingMobileMenu({
  links,
  signIn,
  openLabel,
  closeLabel,
}: MarketingMobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setIsOpen(false), []);

  useDismiss(containerRef, isOpen, close);

  const itemClass =
    "block rounded-lg px-3 py-3 text-base font-medium text-graphite hover:bg-surface hover:text-ink";

  return (
    <div ref={containerRef} className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="marketing-mobile-menu"
        aria-label={isOpen ? closeLabel : openLabel}
        className="grid size-9 place-items-center rounded-control text-ink transition-colors hover:bg-surface"
      >
        {isOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
      </button>

      {isOpen && (
        <nav
          id="marketing-mobile-menu"
          aria-label={openLabel}
          className="absolute inset-x-0 top-full border-b border-border bg-white px-4 py-3 shadow-popover"
        >
          <ul>
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={close} className={itemClass}>
                  {label}
                </Link>
              </li>
            ))}
            {signIn && (
              <li className="sm:hidden">
                <Link href={signIn.href} onClick={close} className={itemClass}>
                  {signIn.label}
                </Link>
              </li>
            )}
          </ul>
          <div className="mt-2 border-t border-border px-3 pt-3 pb-1 min-[480px]:hidden">
            <LanguageSwitcher />
          </div>
        </nav>
      )}
    </div>
  );
}
