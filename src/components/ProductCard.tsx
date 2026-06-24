"use client";

import { Product } from "@/data/products";
import { motion } from "framer-motion";
import Image from "next/image";
import { useModal } from "@/context/ModalContext";

type Props = {
  product: Product;
  index: number;
  allProducts: Product[];
};

const tagColors: Record<string, string> = {
  "Más vendido": "bg-green-600 text-green-50",
  Popular: "bg-green-600 text-green-50",
  Nuevo: "bg-blue-500 text-blue-50",
  Premium: "bg-purple-600 text-purple-50",
  Especial: "bg-rose-500 text-rose-50",
  Exclusivo: "bg-kraft-accent text-kraft-dark",
};

const colorMap: Record<string, string> = {
  "1 Color": "bg-green-100 border-green-400 text-green-900",
  "Full color": "bg-green-600 border-green-500 text-green-50",
  Natural: "bg-green-100 border-green-400 text-green-900",
  Blanco: "bg-white border-gray-300 text-gray-800",
  Negro: "bg-gray-900 border-gray-600 text-gray-100",
  "Kraft oscuro": "bg-green-900 border-green-700 text-green-100",
};

export default function ProductCard({ product, index, allProducts }: Props) {
  const { open } = useModal();
  const isTube = product.ref === "KR-011";
  const dimensionText = isTube
    ? `⌀ 8cm × ${product.dimensions.largo}cm largo`
    : `${product.dimensions.largo} × ${product.dimensions.ancho} × ${product.dimensions.alto} cm`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onClick={() => open(product, allProducts)}
      className="relative shrink-0 w-80 bg-kraft-card border border-white/10 rounded-2xl overflow-hidden group cursor-pointer hover:border-kraft-accent/40 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(76,175,115,0.18)] hover:-translate-y-1"
    >
      {/* Tag */}
      {product.tag && (
        <span
          className={`absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full ${tagColors[product.tag] ?? "bg-kraft-accent text-kraft-dark"}`}
        >
          {product.tag}
        </span>
      )}

      {/* Hint "Ver detalles" */}
      <div className="absolute top-3 right-3 z-10 bg-black/40 backdrop-blur-sm text-kraft-accent text-xs font-semibold px-2.5 py-1 rounded-full border border-kraft-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Ver detalles →
      </div>

      {/* Imagen / Placeholder */}
      <div className="relative h-52 bg-kraft-dark/60 overflow-hidden">
        {product.images?.front ? (
          <Image
            src={product.images.front}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="320px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 120 100"
              className="w-36 h-36 text-kraft-accent/30 group-hover:text-kraft-accent/60 transition-colors duration-500"
              fill="currentColor"
            >
              {isTube ? (
                <>
                  <ellipse cx="60" cy="20" rx="30" ry="12" />
                  <rect x="30" y="20" width="60" height="60" />
                  <ellipse cx="60" cy="80" rx="30" ry="12" />
                </>
              ) : (
                <>
                  <polygon points="20,35 60,15 100,35 60,55" />
                  <polygon points="20,35 20,75 60,55 60,95" />
                  <polygon points="100,35 100,75 60,55 60,95" />
                </>
              )}
            </svg>
          </div>
        )}
        <span className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-sm text-kraft-muted text-xs font-mono px-2 py-0.5 rounded z-10">
          {product.ref}
        </span>
      </div>

      {/* Contenido */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-kraft-light group-hover:text-kraft-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-kraft-accent font-mono text-sm mt-1 font-semibold">
            📐 {dimensionText}
          </p>
        </div>

        <div>
          <p className="text-xs text-kraft-muted uppercase tracking-wider mb-2 font-semibold">
            ¿Qué cabe?
          </p>
          <ul className="space-y-1">
            {product.capacity.slice(0, 2).map((item) => (
              <li key={item} className="text-sm text-kraft-muted flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-kraft-accent shrink-0" />
                {item}
              </li>
            ))}
            {product.capacity.length > 2 && (
              <li className="text-xs text-kraft-accent/70 pl-3.5">
                +{product.capacity.length - 2} más...
              </li>
            )}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {product.colors.map((color) => (
            <span
              key={color}
              className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colorMap[color] ?? "bg-kraft-accent/20 border-kraft-accent text-kraft-light"}`}
            >
              {color}
            </span>
          ))}
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); open(product, allProducts); }}
          className="block w-full text-center bg-kraft-accent/10 hover:bg-kraft-accent/20 border border-kraft-accent/30 hover:border-kraft-accent text-kraft-accent font-semibold py-2.5 rounded-xl text-sm transition-all duration-300"
        >
          Ver detalles completos
        </button>
      </div>
    </motion.article>
  );
}
