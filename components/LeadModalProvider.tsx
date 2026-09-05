"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import FounderModal from "./FounderModal";

/**
 * One lead-capture modal for the whole app.
 *
 * The reserve/book CTAs live in server components (FinalCTA, FutureCTA,
 * Scholarship…), which can't hold modal state themselves. Hoisting the state
 * here lets any of them drop in a <LeadCTA> without becoming client components,
 * and keeps a single <FounderModal> mounted instead of one per button.
 */

type Ctx = { open: (plan?: string) => void };

const LeadModalContext = createContext<Ctx | null>(null);

export function useLeadModal(): Ctx {
  const ctx = useContext(LeadModalContext);
  // A CTA rendered outside the provider should degrade, not crash the page.
  return ctx ?? { open: () => {} };
}

export default function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [openPlan, setOpenPlan] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback((plan?: string) => {
    setOpenPlan(plan ?? null);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <LeadModalContext.Provider value={value}>
      {children}
      <FounderModal open={isOpen} plan={openPlan} onClose={() => setIsOpen(false)} />
    </LeadModalContext.Provider>
  );
}
