import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { type HyperionContext, DEFAULT_HYPERION_CONTEXT } from "../types/hyperionContext";

type AppMode = "hyperion" | "agent";

interface TransitionContextType {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  hyperionContext: HyperionContext;
  setHyperionContext: (ctx: HyperionContext) => void;
  isTransitioning: boolean;
  startTransition: (from: AppMode, to: AppMode) => void;
  endTransition: () => void;
}

const TransitionCtx = createContext<TransitionContextType | null>(null);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [appMode, setAppModeRaw] = useState<AppMode>("hyperion");
  const [hyperionContext, setHyperionContext] = useState<HyperionContext>(DEFAULT_HYPERION_CONTEXT);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const setAppMode = useCallback((mode: AppMode) => {
    setAppModeRaw(mode);
  }, []);

  const startTransition = useCallback((_from: AppMode, to: AppMode) => {
    setIsTransitioning(true);
    // Transition animation runs, then we switch mode
    setTimeout(() => {
      setAppModeRaw(to);
      setTimeout(() => setIsTransitioning(false), 400);
    }, 400);
  }, []);

  const endTransition = useCallback(() => {
    setIsTransitioning(false);
  }, []);

  return (
    <TransitionCtx.Provider value={{ appMode, setAppMode, hyperionContext, setHyperionContext, isTransitioning, startTransition, endTransition }}>
      {children}
    </TransitionCtx.Provider>
  );
}

export function useTransition() {
  const ctx = useContext(TransitionCtx);
  if (!ctx) throw new Error("useTransition must be used within TransitionProvider");
  return ctx;
}
