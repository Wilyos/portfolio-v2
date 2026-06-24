"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useModal } from "@/context/ModalContext";
import { Product } from "@/data/products";

/* ── helpers ──────────────────────────────────────────── */
const colorMap: Record<string, string> = {
  "1 Color": "bg-green-100 border-green-400 text-green-900",
  "Full color": "bg-green-600 border-green-500 text-green-50",
  Natural: "bg-green-100 border-green-400 text-green-900",
  Blanco: "bg-white border-gray-300 text-gray-800",
  Negro: "bg-gray-900 border-gray-600 text-gray-100",
  "Kraft oscuro": "bg-green-900 border-green-700 text-green-100",
};

const tagColors: Record<string, string> = {
  "Más vendido": "bg-green-600 text-green-50",
  Popular: "bg-green-600 text-green-50",
  Nuevo: "bg-blue-500 text-blue-50",
  Premium: "bg-purple-600 text-purple-50",
  Especial: "bg-rose-500 text-rose-50",
  Exclusivo: "bg-kraft-accent text-kraft-dark",
};

/* Imágenes placeholder SVG inline por slot */
function BoxSVG({ type }: { type: "front" | "open" | "side" | "scale" }) {
  const isTube = false; // se sobreescribe vía prop si se necesita
  const views = {
    front: (
      <g fill="currentColor">
        <polygon points="20,35 60,15 100,35 60,55" opacity="0.9" />
        <polygon points="20,35 20,75 60,55 60,95" opacity="0.6" />
        <polygon points="100,35 100,75 60,55 60,95" opacity="0.75" />
      </g>
    ),
    open: (
      <g fill="currentColor">
        <polygon points="20,45 60,25 100,45 60,65" opacity="0.7" />
        <polygon points="20,45 20,85 60,65 60,105" opacity="0.5" />
        <polygon points="100,45 100,85 60,65 60,105" opacity="0.65" />
        <polygon points="20,45 60,25 60,5 20,25" opacity="0.4" />
        <polygon points="100,45 60,25 60,5 100,25" opacity="0.3" />
      </g>
    ),
    side: (
      <g fill="currentColor">
        <rect x="25" y="20" width="70" height="65" rx="2" opacity="0.6" />
        <rect x="25" y="20" width="70" height="12" rx="2" opacity="0.9" />
        <line
          x1="25"
          y1="32"
          x2="95"
          y2="32"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />
      </g>
    ),
    scale: (
      <g fill="currentColor">
        <polygon points="20,35 60,15 100,35 60,55" opacity="0.5" />
        <polygon points="20,35 20,75 60,55 60,95" opacity="0.35" />
        <polygon points="100,35 100,75 60,55 60,95" opacity="0.45" />
        <text x="60" y="80" textAnchor="middle" fontSize="9" opacity="0.8">
          medidas
        </text>
        <line x1="20" y1="98" x2="100" y2="98" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="20" y1="95" x2="20" y2="101" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
        <line x1="100" y1="95" x2="100" y2="101" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 120 110" className="w-full h-full" fill="none">
      {views[type]}
    </svg>
  );
}

const SLIDES = ["front", "open", "side", "scale"] as const;
const SLIDE_LABELS = ["Vista frontal", "Abierto", "Vista lateral", "Con medidas"];

type SlideKey = typeof SLIDES[number];

/* ── Carrusel ─────────────────────────────────────────── */
function Carousel({ product }: { product: Product }) {
  const [current, setCurrent] = useState(0);
  const isTube = product.ref === "KR-011";

  // Cuando cambia el producto, volver al primer slide
  useEffect(() => { setCurrent(0); }, [product.id]);

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);

  const imgForSlide = (key: SlideKey): string | null =>
    product.images?.[key] ?? null;

  const currentImg = imgForSlide(SLIDES[current]);

  return (
    <div className="relative flex flex-col h-full select-none">
      {/* Slide principal */}
      <div className="relative flex-1 flex items-center justify-center bg-kraft-dark/60 rounded-2xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${product.id}-${current}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {currentImg ? (
              <Image
                src={currentImg}
                alt={`${product.name} — ${SLIDE_LABELS[current]}`}
                fill
                className="object-contain p-1"
                sizes="(max-width: 768px) 90vw, 480px"
                priority={current === 0}
              />
            ) : isTube ? (
              <svg viewBox="0 0 120 110" className="w-48 h-48 text-kraft-accent/50" fill="currentColor">
                <ellipse cx="60" cy="25" rx="30" ry="12" />
                <rect x="30" y="25" width="60" height="60" />
                <ellipse cx="60" cy="85" rx="30" ry="12" opacity="0.7" />
              </svg>
            ) : (
              <div className="w-48 h-48 text-kraft-accent/50">
                <BoxSVG type={SLIDES[current]} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Flechas */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 border border-white/10 flex items-center justify-center text-kraft-muted hover:text-kraft-accent hover:border-kraft-accent/40 transition-all z-10"
          aria-label="Anterior imagen"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 border border-white/10 flex items-center justify-center text-kraft-muted hover:text-kraft-accent hover:border-kraft-accent/40 transition-all z-10"
          aria-label="Siguiente imagen"
        >
          ›
        </button>

        {/* Label del slide */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-kraft-muted text-xs px-3 py-1 rounded-full z-10">
          {SLIDE_LABELS[current]}
        </div>
      </div>

      {/* Miniaturas */}
      <div className="flex gap-2 mt-2 justify-center">
        {SLIDES.map((slide, i) => {
          const thumbImg = imgForSlide(slide);
          return (
            <button
              key={slide}
              onClick={() => setCurrent(i)}
              className={`w-16 h-16 sm:w-14 sm:h-14 rounded-lg border transition-all overflow-hidden flex items-center justify-center ${
                i === current
                  ? "border-kraft-accent bg-kraft-accent/10 text-kraft-accent"
                  : "border-white/10 bg-kraft-dark/60 text-kraft-muted/40 hover:border-white/30"
              }`}
              aria-label={SLIDE_LABELS[i]}
            >
              {thumbImg ? (
                <div className="relative w-full h-full">
                  <Image
                    src={thumbImg}
                    alt={SLIDE_LABELS[i]}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
              ) : isTube ? (
                <svg viewBox="0 0 120 110" fill="currentColor" className="w-8 h-8">
                  <ellipse cx="60" cy="25" rx="30" ry="12" />
                  <rect x="30" y="25" width="60" height="60" />
                  <ellipse cx="60" cy="85" rx="30" ry="12" opacity="0.7" />
                </svg>
              ) : (
                <div className="w-8 h-8">
                  <BoxSVG type={slide} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Panel de información ─────────────────────────────── */
function ProductInfo({
  product,
  onPrev,
  onNext,
  currentIndex,
  total,
}: {
  product: Product;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
}) {
  const isTube = product.ref === "KR-011";
  const dimensionText = isTube
    ? `⌀ 8 cm × ${product.dimensions.largo} cm largo`
    : `${product.dimensions.largo} × ${product.dimensions.ancho} × ${product.dimensions.alto} cm`;

  const waMessage = encodeURIComponent(
    `Hola, quiero cotizar el empaque ${product.ref} (${product.name})`
  );

  return (
    <div className="flex flex-col justify-between gap-5 sm:gap-6 sm:h-full pb-2">
      {/* Encabezado */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-1">
          <div>
            <span className="text-kraft-muted font-mono text-sm">{product.ref}</span>
            {product.tag && (
              <span
                className={`ml-3 text-xs font-bold px-2.5 py-0.5 rounded-full ${tagColors[product.tag] ?? "bg-kraft-accent text-kraft-dark"}`}
              >
                {product.tag}
              </span>
            )}
          </div>
          {/* Contador */}
          <span className="text-kraft-muted text-xs shrink-0">
            {currentIndex + 1} / {total}
          </span>
        </div>
        <h2 className="text-3xl font-bold text-kraft-light leading-tight mt-2">
          {product.name}
        </h2>
      </div>

      {/* Dimensiones */}
      <div className="bg-kraft-dark/50 border border-white/10 rounded-xl p-4 space-y-3">
        <p className="text-kraft-accent text-xs uppercase tracking-widest font-semibold">
          Dimensiones
        </p>
        <p className="text-kraft-light text-2xl font-mono font-bold tracking-tight">
          {dimensionText}
        </p>
        {!isTube && (
          <div className="grid grid-cols-3 gap-2 mt-2">
            {(["largo", "ancho", "alto"] as const).map((dim) => (
              <div
                key={dim}
                className="bg-white/5 rounded-lg p-2 text-center border border-white/5"
              >
                <p className="text-kraft-muted text-xs capitalize">{dim}</p>
                <p className="text-kraft-light font-bold text-lg">
                  {product.dimensions[dim]}
                  <span className="text-kraft-muted text-xs font-normal"> cm</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ¿Qué cabe? */}
      <div>
        <p className="text-kraft-accent text-xs uppercase tracking-widest font-semibold mb-3">
          ¿Empaque apto para?
        </p>
        <div className="grid grid-cols-1 gap-2">
          {product.capacity.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2 border border-white/5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-kraft-accent shrink-0" />
              <span className="text-kraft-light text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Colores */}
      <div>
        <p className="text-kraft-accent text-xs uppercase tracking-widest font-semibold mb-3">
          Colores disponibles
        </p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <span
              key={color}
              className={`text-sm px-3 py-1 rounded-full border font-medium ${colorMap[color] ?? "bg-kraft-accent/20 border-kraft-accent text-kraft-light"}`}
            >
              {color}
            </span>
          ))}
        </div>
      </div>

      {/* Acciones */}
      <div className="flex flex-col gap-3 pt-2">
        <a
          href={`https://wa.me/573116111687?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold py-3 rounded-xl text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(76,175,115,0.45)]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Cotizar por WhatsApp
        </a>

        {/* Navegación prev / next */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 hover:border-kraft-accent/40 text-kraft-light font-semibold py-2.5 rounded-xl text-sm transition-all"
          >
            ← Anterior
          </button>
          <button
            onClick={onNext}
            disabled={currentIndex === total - 1}
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed border border-white/10 hover:border-kraft-accent/40 text-kraft-light font-semibold py-2.5 rounded-xl text-sm transition-all"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Modal principal ──────────────────────────────────── */
export default function ProductModal() {
  const { openProduct, allProducts, close, goTo } = useModal();

  const currentIndex = openProduct
    ? allProducts.findIndex((p) => p.id === openProduct.id)
    : -1;

  const handlePrev = () => {
    if (currentIndex > 0) goTo(allProducts[currentIndex - 1]);
  };

  const handleNext = () => {
    if (currentIndex < allProducts.length - 1) goTo(allProducts[currentIndex + 1]);
  };

  // Ref siempre actualizado — evita que el array de deps cambie de tamaño
  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(undefined);
  keyHandlerRef.current = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft" && currentIndex > 0) goTo(allProducts[currentIndex - 1]);
    if (e.key === "ArrowRight" && currentIndex < allProducts.length - 1) goTo(allProducts[currentIndex + 1]);
  };

  // Listener estable: se registra una sola vez, ref siempre tiene valores frescos
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandlerRef.current?.(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Bloquear scroll del body mientras el modal está abierto
  useEffect(() => {
    document.body.style.overflow = openProduct ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [openProduct]);

  return (
    <AnimatePresence>
      {openProduct && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal tipo libro */}
          <motion.div
            key={`modal-${openProduct.id}`}
            initial={{ opacity: 0, scale: 0.92, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto relative w-full sm:max-w-4xl bg-kraft-card border border-white/10 sm:rounded-3xl rounded-t-3xl shadow-[0_32px_80px_rgba(0,0,0,0.7)] overflow-hidden
                         flex flex-col sm:flex-row
                         max-h-[92dvh] sm:max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Línea central — solo desktop */}
              <div className="hidden sm:block absolute left-1/2 top-8 bottom-8 w-px bg-white/5 z-10" />

              {/* ── Carrusel ── móvil: altura fija arriba / desktop: mitad izquierda */}
              <div className="sm:w-1/2 p-3 sm:p-8 border-b sm:border-b-0 sm:border-r border-white/5 shrink-0 h-80 sm:h-auto">
                <Carousel product={openProduct} />
              </div>

              {/* ── Información ── móvil: scroll abajo / desktop: mitad derecha */}
              <div className="sm:w-1/2 p-4 sm:p-8 overflow-y-auto flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={openProduct.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="h-full"
                  >
                    <ProductInfo
                      product={openProduct}
                      onPrev={handlePrev}
                      onNext={handleNext}
                      currentIndex={currentIndex}
                      total={allProducts.length}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Botón cerrar */}
              <button
                onClick={close}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-kraft-muted hover:text-kraft-light transition-all"
                aria-label="Cerrar"
              >
                ✕
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
