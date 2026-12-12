import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import type { RefObject } from "react";
import { frameworkName, navItems } from "../../data/site";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ isOpen, onClose, triggerRef }: MobileMenuProps) {
  const menuRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const menu = menuRef.current;
    const focusableElements = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const firstFocusable = focusableElements?.[0];
    const lastFocusable = focusableElements?.[focusableElements.length - 1];
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    firstFocusable?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab" && firstFocusable && lastFocusable) {
        if (event.shiftKey && document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        } else if (!event.shiftKey && document.activeElement === lastFocusable) {
          event.preventDefault();
          firstFocusable.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-[1px] xl:hidden"
      onClick={onClose}
    >
      <section
        id="mobile-navigation"
        ref={menuRef}
        aria-label="Mobile navigation"
        aria-modal="true"
        className="ml-auto flex h-full w-[min(22rem,88vw)] flex-col overflow-y-auto bg-ivory px-6 pb-8 pt-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-heading text-lg font-semibold text-charcoal">Menu</span>
          <button
            aria-label="Close navigation menu"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-charcoal transition-colors hover:bg-charcoal/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={22} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center rounded-md px-3 font-body text-base transition-colors hover:bg-charcoal/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                      active ? "bg-charcoal/5 font-medium text-charcoal" : "text-charcoal"
                    }`}
                    onClick={onClose}
                    to={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link
          className="mt-6 flex min-h-12 items-center justify-center rounded-md bg-charcoal px-5 font-body font-medium text-ivory hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          onClick={onClose}
          to="/framework"
        >
          Explore {frameworkName}
        </Link>
      </section>
    </div>
  );
}
