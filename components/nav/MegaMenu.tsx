import type { Menu } from "./menus";

/* Desktop dropdown panel: opens on hover / keyboard focus of its nav item
   (pure CSS via the parent's `group`), with a short fade + lift. The invisible
   top padding bridges the gap so the pointer can travel into the panel. */
export default function MegaMenu({ menu, onPage }: { menu: Menu; onPage: boolean }) {
  const href = (id: string) => (onPage ? `#${id}` : `${menu.page}#${id}`);
  return (
    <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
      <div className="flex translate-y-2 gap-3 rounded-[18px] border border-[#ececec] bg-white p-3 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-within:translate-y-0">
        <ul className="grid flex-1 grid-cols-2 gap-1">
          {menu.items.map((it, i) => (
            <li key={it.id} className="mega-item" style={{ ["--i" as string]: i }}>
              <a
                href={href(it.id)}
                className="group/item flex items-start gap-3 rounded-[12px] p-2.5 transition-colors hover:bg-[#fff6ee]"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-[#f0f0f0] bg-[#fafafa] transition-transform duration-300 group-hover/item:-rotate-6 group-hover/item:scale-110">
                  <img src={it.icon} alt="" aria-hidden className="size-5 object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium leading-5 text-[#0b0b0b] transition-colors group-hover/item:text-[#ff6800]">
                    {it.label}
                  </span>
                  <span className="block text-[12px] leading-4 text-[#7a7a7a]">{it.desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={menu.page}
          className="group/feat relative flex w-[210px] shrink-0 flex-col overflow-hidden rounded-[14px] bg-[linear-gradient(160deg,#fff3e8_0%,#f3e8ff_100%)] p-4"
        >
          {/* image gets its own band at the top — text never sits on it */}
          <span className="relative mb-3 flex h-[112px] items-end justify-center">
            <span aria-hidden className="absolute inset-x-4 bottom-0 h-3 rounded-[50%] bg-black/10 blur-[6px]" />
            <img
              src={menu.feature.img}
              alt=""
              aria-hidden
              className="relative max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover/feat:-translate-y-1 group-hover/feat:rotate-3 group-hover/feat:scale-105"
            />
          </span>
          <span className="relative text-[14px] font-semibold leading-5 text-[#0b0b0b]">{menu.feature.title}</span>
          <span className="relative mt-1 text-[12px] leading-4 text-[#5a5a5a]">{menu.feature.text}</span>
          <span className="relative mt-auto inline-flex items-center gap-1 pt-3 text-[13px] font-semibold text-[#ff6800]">
            {menu.feature.cta}
            <span className="transition-transform group-hover/feat:translate-x-1">→</span>
          </span>
        </a>
      </div>
    </div>
  );
}
