"use client";

import { createContext, useCallback, useContext, useState, ReactNode } from "react";
import { Product } from "@/data/products";

type ModalContextType = {
  openProduct: Product | null;
  allProducts: Product[];
  open: (product: Product, list: Product[]) => void;
  close: () => void;
  goTo: (product: Product) => void;
};

const ModalContext = createContext<ModalContextType | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [openProduct, setOpenProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  const open = useCallback((product: Product, list: Product[]) => {
    setAllProducts(list);
    setOpenProduct(product);
  }, []);

  const close = useCallback(() => setOpenProduct(null), []);

  const goTo = useCallback((product: Product) => setOpenProduct(product), []);

  return (
    <ModalContext.Provider value={{ openProduct, allProducts, open, close, goTo }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal debe usarse dentro de ModalProvider");
  return ctx;
}
