import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

type Item = { label: string; to: string };

interface BurgerMenuProps {
  items?: Item[];
  className?: string;          // container placement (e.g., "absolute bottom-4 left-4")
  buttonClassName?: string;    // style override for the button
}

export default function BurgerMenu({
  className = "",
  buttonClassName = "",
  items = [
    { label: "About", to: "/about" },
    { label: "Privacy", to: "/privacy" },
    { label: "Terms of use", to: "/terms" },
    { label: "FAQ", to: "/faq" },
  ],
}: BurgerMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // close on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const t = e.target as Node;
      if (!menuRef.current || !btnRef.current) return;
      if (!menuRef.current.contains(t) && !btnRef.current.contains(t)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // close on Escape
  useEffect(() => {
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Button */}
      <button
        ref={btnRef}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center justify-center rounded-xl border px-3 py-2 transition
                    focus:outline-none focus:ring-2
                    border-black/15 bg-white text-gray-900 hover:bg-black/5
                    ${buttonClassName}`}
      >
        {/* Hamburger icon (always visible on light/dark because it inherits text color) */}
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" role="img">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span className="sr-only">Open footer menu</span>
      </button>

      {/* Menu */}
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Footer menu"
          className="absolute z-50 mt-2 w-56 rounded-2xl border border-black/10 bg-white text-gray-900 shadow-xl p-2"
        >
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              role="menuitem"
              className="block w-full rounded-xl px-3 py-2 text-sm hover:bg-black/5"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
