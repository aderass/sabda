"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types/site";

interface NavbarProps {
  brandName: string;
  brandLogoSrc: string;
  solutionsLabel: string;
  menuLabel: string;
  contactLabel: string;
  navLinks: NavLink[];
  solutionLinks: NavLink[];
  contactHref: string;
}

export function Navbar({
  brandName,
  brandLogoSrc,
  solutionsLabel,
  menuLabel,
  contactLabel,
  navLinks,
  solutionLinks,
  contactHref,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);

  return (
    <header className="navbar">
      <Container className="navbar__inner">
        <Link className="navbar__brand" href="/" aria-label={brandName}>
          <Image src={brandLogoSrc} alt={`${brandName} logo`} width={160} height={42} priority />
        </Link>

        <nav className={cn("navbar__nav", isOpen && "is-open")} aria-label="Main navigation">
          <div className="navbar__nav-group">
            <div className={cn("navbar__dropdown", isSolutionsOpen && "is-open")}>
              <button
                className="navbar__link navbar__link--button"
                type="button"
                onClick={() => setIsSolutionsOpen((current) => !current)}
                aria-expanded={isSolutionsOpen}
              >
                {solutionsLabel}
              </button>
              <div className="navbar__dropdown-panel">
                {solutionLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="navbar__dropdown-link" onClick={() => setIsOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="navbar__link" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>

          <Button href={contactHref} variant="primary" className="navbar__cta" onClick={() => setIsOpen(false)}>
            {contactLabel}
          </Button>
        </nav>

        <button
          className="navbar__menu-button"
          type="button"
          aria-label={menuLabel}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </Container>
    </header>
  );
}
