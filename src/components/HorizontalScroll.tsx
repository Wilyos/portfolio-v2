"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const clip = clipRef.current;
    const track = trackRef.current;
    if (!section || !clip || !track) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - clip.offsetWidth),
        ease: "none",
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${track.scrollWidth - clip.offsetWidth}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        animation: tween,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="catalogo"
      ref={sectionRef}
      className="relative bg-kraft-dark"
    >
      {/* Header fijo sobre el track */}
      <div className="absolute top-0 left-0 right-0 z-20 px-12 pt-10 pb-4 bg-linear-to-b from-kraft-dark via-kraft-dark/90 to-transparent pointer-events-none">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-kraft-accent text-sm font-semibold tracking-widest uppercase mb-1">
              Catálogo 2026
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-kraft-light">
              Nuestras Referencias
            </h2>
          </div>
          <p className="text-kraft-muted text-sm hidden md:block">
            {products.length} modelos disponibles
          </p>
        </div>
      </div>

      {/* Contenedor con clip para evitar overflow horizontal visible */}
      <div ref={clipRef} className="overflow-hidden w-full h-screen">
        {/* Track horizontal */}
        <div
          ref={trackRef}
          className="flex items-center gap-6 px-12 pt-40 pb-16 will-change-transform h-full"
          style={{ width: "max-content" }}
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} allProducts={products} />
          ))}

          {/* Tarjeta de cierre */}
          <div className="shrink-0 w-80 h-115 flex flex-col items-center justify-center text-center border border-dashed border-kraft-accent/30 rounded-2xl px-8 gap-6">
            <div className="w-16 h-16 rounded-full bg-kraft-accent/10 flex items-center justify-center text-3xl">
              📦
            </div>
            <div>
              <p className="text-kraft-light text-xl font-bold mb-2">
                ¿No encuentras lo que buscas?
              </p>
              <p className="text-kraft-muted text-sm leading-relaxed">
                Fabricamos empaques a medida según tu especificación.
              </p>
            </div>
            <a
              href="https://wa.me/573116111687?text=Hola,%20necesito%20un%20empaque%20personalizado"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-kraft-accent hover:bg-kraft-accent/90 text-kraft-dark font-bold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105"
            >
              Solicitar diseño
            </a>
          </div>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-kraft-accent rounded-full transition-all duration-100"
          style={{ width: "0%" }}
        />
      </div>
    </section>
  );
}
