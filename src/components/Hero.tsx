"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-kraft-dark">
      {/* Imagen de fondo para PC */}
      <div className="absolute inset-0 hidden md:block select-none pointer-events-none">
        <Image
          src="/HeroH.webp" 
          alt="Fondo de pantalla Hero PC"
          fill
          priority
          sizes="(min-width: 768px) 100vw, 1px"
          className="object-cover"
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-kraft-dark/75" />
      </div>

      {/* Imagen de fondo para Móvil */}
      <div className="absolute inset-0 block md:hidden select-none pointer-events-none">
        <Image
          src="/Herov.webp"
          alt="Fondo de pantalla Hero Móvil"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 1px"
          className="object-cover"
        />
        {/* Overlay oscuro para legibilidad */}
        <div className="absolute inset-0 bg-kraft-dark/75" />
      </div>

      {/* Textura de fondo */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none select-none z-1"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c8a96e' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Tag superior */}
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block bg-kraft-accent/20 border border-kraft-accent/40 text-kraft-accent text-sm font-medium px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase"
        >
          Empaques de Papel premium Personalizables
        </motion.span>

        {/* Título principal */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-kraft-light leading-tight mb-6"
        >
          Empaques que{" "}
          <span className="text-kraft-accent italic">hablan</span>
          <br />
          por tu marca
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-kraft-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Más de 12 referencias en papel premium, personalizables en 1 color o
          multicolor. Diseñados para proteger y enamorar a tus clientes.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#catalogo"
            className="bg-kraft-accent hover:bg-kraft-accent/90 text-kraft-dark font-bold px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(76,175,115,0.45)]"
          >
            Ver Catálogo
          </a>
          <a
            href="https://wa.me/573116111687?text=Hola,%20quiero%20cotizar%20empaques%20kraft"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-kraft-accent/50 text-kraft-accent hover:bg-kraft-accent/10 font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-300"
          >
            Cotizar ahora →
          </a>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-kraft-muted"
      >
        <span className="text-xs tracking-widest uppercase">
          Desliza para explorar
        </span>
        <motion.div
          animate={{ x: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="text-kraft-accent text-2xl"
        >
          →
        </motion.div>
      </motion.div>
    </section>
  );
}
