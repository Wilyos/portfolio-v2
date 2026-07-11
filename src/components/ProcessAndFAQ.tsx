"use client";

import { motion } from "framer-motion";

export default function ProcessAndFAQ() {
  const processSteps = [
    {
      step: "01",
      title: "Diseño y Preparación",
      desc: "Envíanos tu logo en formato editable (Corel, Illustrator o PDF). Manejamos medidas estándar o fabricamos a tu gusto."
    },
    {
      step: "02",
      title: "Producción",
      desc: "Fabricación en materiales biodegradables (kraft o maule 280g) de 8 a 14 días. Opcional: laminado interno."
    },
    {
      step: "03",
      title: "Pagos y Envío",
      desc: "50% de anticipo y 50% previo al despacho. Enviamos desde Bogotá a todo el país y al exterior (envío a cargo del cliente)."
    }
  ];

  const faqs = [
    {
      q: "¿Qué materiales utilizan?",
      a: "Fabricamos con materiales biodegradables de 280 gr. Puedes elegir entre kraft color café o maule color blanco, ambos personalizables con el logo de tu restaurante o negocio."
    },
    {
      q: "¿Cuál es la cantidad mínima?",
      a: "Imprimimos desde un mínimo de 1000 unidades por referencia, a una tinta o a todo color según lo requieran."
    },
    {
      q: "¿Se pueden laminar por dentro?",
      a: "Sí, ofrecemos la opción de laminado interno, ideal para empaques destinados a comidas con salsas, grasas o aceites."
    },
    {
      q: "¿Manejan medidas estándar o personalizadas?",
      a: "Manejamos medidas estándar y también brindamos la opción de fabricar a la medida según el gusto y necesidad del cliente."
    },
    {
      q: "¿Cuáles son las formas de pago?",
      a: "Trabajamos con el 50% de anticipo para iniciar y el 50% restante antes de despachar el pedido. Contamos con cuentas bancarias detalladas al final del portafolio."
    },
    {
      q: "¿Qué se necesita para iniciar el diseño?",
      a: "Para iniciar el proceso de diseño se requieren los logotipos en formato editable (Corel Draw, Illustrator o PDF)."
    },
    {
      q: "¿Dónde están ubicados y realizan envíos?",
      a: "Nuestra fábrica está ubicada en Bogotá, Colombia. Enviamos dentro y fuera del país (el valor del envío es asumido por el cliente)."
    }
  ];

  return (
    <section className="bg-kraft-dark py-24 border-t border-white/5 relative z-10" id="info-section">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Título Proceso */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-kraft-light mb-6"
          >
            Nuestro <span className="text-kraft-accent italic">Proceso</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-kraft-muted text-lg max-w-2xl mx-auto"
          >
            Te acompañamos desde la idea hasta la entrega de tu empaque ideal, garantizando la mejor calidad en cada paso.
          </motion.p>
        </div>

        {/* Proceso Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-kraft-card border border-white/5 p-8 rounded-2xl relative overflow-hidden group hover:border-kraft-accent/30 transition-colors"
            >
              <span className="text-8xl font-black text-white/5 absolute -top-4 -right-4 group-hover:text-kraft-accent/10 transition-colors">
                {item.step}
              </span>
              <h3 className="text-2xl font-bold text-kraft-light mb-4 relative z-10">{item.title}</h3>
              <p className="text-kraft-muted leading-relaxed relative z-10">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-kraft-light mb-10 text-center"
          >
            Preguntas <span className="text-kraft-accent">frecuentes</span>
          </motion.h3>

          <div className="grid gap-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-kraft-card/50 border border-white/10 rounded-xl p-6 hover:bg-kraft-card transition-colors"
              >
                <h4 className="text-lg font-semibold text-kraft-light mb-2 flex items-start gap-3">
                  <span className="text-kraft-accent shrink-0">✦</span>
                  {faq.q}
                </h4>
                <p className="text-kraft-muted leading-relaxed pl-7">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Info de cuentas bancarias (Opcional, resaltado al final) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-white/5 border border-white/10 p-6 rounded-xl text-center"
          >
            <p className="text-kraft-light">
              <span className="font-bold text-kraft-accent">Métodos de pago:</span> Recuerda que para formalizar tu pedido requerimos el 50% de anticipo. 
              <br className="md:hidden" /> Visualiza nuestras cuentas bancarias al final de este portafolio.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
