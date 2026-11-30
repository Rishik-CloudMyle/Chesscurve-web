"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { COUNTRIES, flagSrc, type Country } from "@/lib/countries";
import { searchCountries } from "@/lib/countrySearch";

/* Searchable country picker: flag, name and calling code per row, India pinned
   to the top. A native <select> can't show flag images (and Windows doesn't
   render flag emoji), hence a custom listbox.

   The list is portalled to <body> with fixed positioning so the lead modal's
   scrolling card can't clip it, and carries data-lenis-prevent so the wheel
   scrolls the list rather than the page. A visually hidden input mirrors the
   value so `required` still blocks submit with the browser's own bubble. */

const PINNED = ["IN"];
const PINNED_ROWS = COUNTRIES.filter((c) => PINNED.includes(c.iso));
const OTHER_ROWS = COUNTRIES.filter((c) => !PINNED.includes(c.iso));

const LIST_MAX_H = 288;

function Flag({ iso }: { iso: string }) {
  return (
    <img
      src={flagSrc(iso)}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      width={21}
      height={14}
      className="h-[14px] w-[21px] shrink-0 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
    />
  );
}

export default function CountrySelect({
  value,
  onChange,
  className = "",
  required = false,
  placeholder = "Select country",
  display = "full",
  leading,
  ariaLabel,
}: {
  /** ISO code of the selected country, or "" */
  value: string;
  onChange: (country: Country) => void;
  /** classes for the trigger — pass the form's input style */
  className?: string;
  required?: boolean;
  placeholder?: string;
  /** what the closed trigger shows: "full" = flag, name (+dial); "dial" = flag +dial; "name" = flag, name */
  display?: "full" | "dial" | "name";
  /** an icon before the flag (e.g. a globe or WhatsApp mark) */
  leading?: React.ReactNode;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<{ left: number; top: number; width: number; up: boolean } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const selected = COUNTRIES.find((c) => c.iso === value);

  const options = useMemo(() => {
    if (!query.trim()) return [...PINNED_ROWS, ...OTHER_ROWS];
    return searchCountries(query);
  }, [query]);

  const close = (refocus = true) => {
    setOpen(false);
    setQuery("");
    if (refocus) triggerRef.current?.focus();
  };

  const pick = (c: Country) => {
    onChange(c);
    close();
  };

  // place the list under the trigger (or above it when the viewport runs out)
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = triggerRef.current?.getBoundingClientRect();
      if (!r) return;
      const width = Math.min(Math.max(r.width, 300), window.innerWidth - 16);
      const left = Math.min(Math.max(8, r.left), window.innerWidth - width - 8);
      const below = window.innerHeight - r.bottom;
      const up = below < LIST_MAX_H + 72 && r.top > below;
      setPos({ left, width, up, top: up ? r.top - 6 : r.bottom + 6 });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const startAt = Math.max(0, options.findIndex((c) => c.iso === value));
    setActive(startAt);
    // Escape closes the list only — capture on window so it never reaches the
    // modal's own document-level Escape handler
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      close();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!popRef.current?.contains(t) && !triggerRef.current?.contains(t)) close(false);
    };
    window.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per open
  }, [open]);

  useEffect(() => setActive(0), [query]);

  // Focus the search box once the list has actually mounted (it waits for
  // `pos`). Skipped on touch screens, where it would throw the keyboard up over
  // the list before the visitor has even looked at it.
  useEffect(() => {
    if (open && pos && window.matchMedia("(pointer: fine)").matches) searchRef.current?.focus();
  }, [open, pos]);

  // keep the highlighted row in view while arrowing
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (options[active]) pick(options[active]);
    } else if (e.key === "Tab") {
      close(false);
    }
  };

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`${className} flex items-center gap-2 pr-9 text-left`}
      >
        {leading}
        {selected ? (
          <>
            <Flag iso={selected.iso} />
            <span className="min-w-0 truncate">
              {display === "dial" ? (
                <span className="font-semibold tabular-nums">{selected.dial}</span>
              ) : display === "name" ? (
                selected.name
              ) : (
                <>
                  {selected.name} <span className="text-[#535353]">({selected.dial})</span>
                </>
              )}
            </span>
          </>
        ) : (
          <span className="truncate text-[#404040]">{placeholder}</span>
        )}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#404040] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* mirrors the value for native `required` validation; the bubble anchors here */}
      <input
        tabIndex={-1}
        aria-hidden
        required={required}
        value={value}
        onChange={() => {}}
        onFocus={() => triggerRef.current?.focus()}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-full opacity-0"
      />

      {open &&
        pos &&
        createPortal(
          <div
            ref={popRef}
            data-lenis-prevent
            className="fixed z-[120] flex flex-col overflow-hidden rounded-[12px] border border-[#e6e6e6] bg-white shadow-[0_24px_48px_-12px_rgba(0,0,0,0.25)]"
            style={{
              left: pos.left,
              width: pos.width,
              ...(pos.up ? { bottom: window.innerHeight - pos.top } : { top: pos.top }),
            }}
          >
            <div className="border-b border-[#e6e6e6] p-2">
              <input
                ref={searchRef}
                role="combobox"
                aria-expanded
                aria-controls={listId}
                aria-activedescendant={options[active] ? `${listId}-${options[active].iso}` : undefined}
                aria-label="Search countries"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKey}
                placeholder="Search country or code"
                className="w-full rounded-[8px] border border-[#e6e6e6] bg-[#fafafa] px-3 py-2 text-[14px] text-[#0b0b0b] outline-none placeholder:text-[#a3a3a3] focus:border-[#ff6800]"
              />
            </div>
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label="Countries"
              className="overflow-y-auto overscroll-contain py-1"
              style={{ maxHeight: LIST_MAX_H }}
            >
              {options.length === 0 && (
                <li className="px-3 py-3 text-[14px] text-[#a3a3a3]">No matching country</li>
              )}
              {options.map((c, i) => (
                <li
                  key={c.iso}
                  id={`${listId}-${c.iso}`}
                  data-index={i}
                  role="option"
                  aria-selected={c.iso === value}
                  onMouseMove={() => setActive(i)}
                  onClick={() => pick(c)}
                  className={`flex cursor-pointer items-center gap-2.5 px-3 py-2 text-[14px] text-[#0b0b0b] ${
                    i === active ? "bg-[#fff3eb]" : ""
                  } ${!query && i === PINNED_ROWS.length - 1 ? "mb-1 border-b border-[#e6e6e6] pb-3" : ""}`}
                >
                  <Flag iso={c.iso} />
                  <span className="min-w-0 flex-1 truncate">{c.name}</span>
                  <span className="shrink-0 tabular-nums text-[#535353]">{c.dial}</span>
                  {c.iso === value && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-[#ff6800]">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </div>
  );
}
