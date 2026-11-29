import { createContext } from "react";
import type { ReactNode } from "react";
import type { Settings } from "../types/Settings";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LOW_STOCK_LIMIT, MAX_DISCOUNT_PERCENT } from "../util/constants";

interface SettingsContextType {
  settings: Settings;
  updateSettings: (changes: Partial<Settings>) => void;
}

const defaultSettings: Settings = {
  shopName: "Grill Master",
  lowStockLimit: LOW_STOCK_LIMIT,
  maxDiscountPercent: MAX_DISCOUNT_PERCENT,
};

export const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<Settings>(
    "settings",
    defaultSettings,
  );

  const updateSettings = (changes: Partial<Settings>) =>
    setSettings((prev) => ({ ...prev, ...changes }));

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}
