"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type MenuItem = {
  id: string;
  name: string;
  arabicName: string;
  description: string;
  arabicDescription: string;
  price: number;
  image: string;
  category: string;
  section: "cafe" | "restaurant";
};

type CartLine = { item: MenuItem; quantity: number };
type Locale = "en" | "ar";
type SiteContextValue = {
  locale: Locale;
  toggleLocale: () => void;
  cart: CartLine[];
  addItem: (item: MenuItem) => void;
  changeQuantity: (id: string, change: number) => void;
  clearCart: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedLocale = localStorage.getItem("maison-locale");
    const savedCart = localStorage.getItem("maison-cart");
    const timer = window.setTimeout(() => {
      if (savedLocale === "ar" || savedLocale === "en") setLocale(savedLocale);
      if (savedCart) {
        try {
          setCart(JSON.parse(savedCart) as CartLine[]);
        } catch {
          localStorage.removeItem("maison-cart");
        }
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    localStorage.setItem("maison-locale", locale);
  }, [locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("maison-cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  function addItem(item: MenuItem) {
    setCart((current) => {
      const found = current.find((line) => line.item.id === item.id);
      return found
        ? current.map((line) => line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { item, quantity: 1 }];
    });
  }

  function changeQuantity(id: string, change: number) {
    setCart((current) => current
      .map((line) => line.item.id === id ? { ...line, quantity: line.quantity + change } : line)
      .filter((line) => line.quantity > 0));
  }

  return (
    <SiteContext.Provider value={{
      locale,
      toggleLocale: () => setLocale((current) => current === "en" ? "ar" : "en"),
      cart,
      addItem,
      changeQuantity,
      clearCart: () => setCart([]),
    }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used within SiteProvider");
  return context;
}