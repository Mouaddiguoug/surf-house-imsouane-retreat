"use client";

import { ChevronDown } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils/cn";

/** The rooms section's id: the panel's target and the navbar's `/#rooms`. */
const ROOMS_ID = "rooms";
const PANEL_ID = "stay-rooms-panel";

type RoomsState = { open: boolean; reveal: () => void; toggle: () => void };

const RoomsContext = React.createContext<RoomsState | null>(null);

function useRooms() {
  const value = React.useContext(RoomsContext);
  if (!value) throw new Error("Rooms parts must sit inside RoomsRevealProvider.");
  return value;
}

function scrollToRooms() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Wait a frame so the panel has started to open before measuring.
  requestAnimationFrame(() => {
    document.getElementById(ROOMS_ID)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  });
}

/**
 * The Original Stay's rooms, held closed under it until asked for.
 *
 * "Choose your stay" (RoomsToggle, in the Stay section) opens and closes
 * the rooms (RoomsReveal, straight under it). A link to `#rooms`, such as
 * the navbar's House, opens them too, on arrival or on click, so it never
 * lands on a closed section.
 */
export function RoomsRevealProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  const reveal = React.useCallback(() => {
    setOpen(true);
    scrollToRooms();
  }, []);

  const toggle = React.useCallback(() => {
    setOpen((was) => {
      if (!was) scrollToRooms();
      return !was;
    });
  }, []);

  React.useEffect(() => {
    const onHash = () => {
      if (window.location.hash === `#${ROOMS_ID}`) reveal();
    };
    // Arriving on /#rooms: open once hydrated, a frame after mount.
    const arrival = requestAnimationFrame(onHash);
    // A link to the hash already in the address bar fires no hashchange.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href, window.location.href);
      if (url.pathname === window.location.pathname && url.hash === `#${ROOMS_ID}`) {
        reveal();
      }
    };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(arrival);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [reveal]);

  const value = React.useMemo(() => ({ open, reveal, toggle }), [open, reveal, toggle]);
  return <RoomsContext.Provider value={value}>{children}</RoomsContext.Provider>;
}

/** "Choose your stay": the quieter way in beside the Stay's main button. */
export function RoomsToggle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open, toggle } = useRooms();
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={PANEL_ID}
      onClick={toggle}
      className={cn(
        "group/toggle inline-flex min-h-11 cursor-pointer items-center gap-2 border-b-2 border-house-terracotta text-base font-semibold",
        className,
      )}
    >
      {children}
      <ChevronDown
        aria-hidden
        className={cn(
          "size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          open ? "rotate-180" : "group-hover/toggle:translate-y-0.5",
        )}
      />
    </button>
  );
}

/**
 * The rooms, opening by animating their grid row from 0fr to 1fr so the
 * height follows the content. The inner box clips rather than hides its
 * overflow: `clip` makes no scroll container, so the rail's sticky pin
 * still holds once open.
 */
export function RoomsReveal({ children }: { children: React.ReactNode }) {
  const { open } = useRooms();
  return (
    <div
      id={PANEL_ID}
      inert={!open}
      className={cn(
        "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="min-h-0 overflow-clip">{children}</div>
    </div>
  );
}
