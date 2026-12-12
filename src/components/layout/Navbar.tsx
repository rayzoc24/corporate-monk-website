import { useCallback, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { frameworkName, navItems, siteName } from "../../data/site";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link
          aria-label={`${siteName} home`}
          className="shrink-0 font-heading text-lg font-semibold tracking-tight text-charcoal transition-opacity hover:opacity-80 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
          to="/"
        >
          {siteName}
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
          {navItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `whitespace-nowrap font-body text-sm transition-colors hover:text-charcoal focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal ${
                  isActive
                    ? "font-medium text-charcoal underline decoration-charcoal/45 underline-offset-8"
                    : "text-muted"
                }`
              }
              key={item.href}
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            className="whitespace-nowrap rounded-md bg-charcoal px-4 py-2.5 font-body text-sm font-medium text-ivory transition-all hover:bg-charcoal/90 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal motion-reduce:transition-none"
            to="/framework"
          >
            Explore {frameworkName}
          </Link>
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-haspopup="dialog"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal xl:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          ref={menuTriggerRef}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </Container>
      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} triggerRef={menuTriggerRef} />
    </header>
  );
}
