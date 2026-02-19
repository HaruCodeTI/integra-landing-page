"use client";

import { motion } from "framer-motion";
import { LeadForm } from "@/components/LeadForm";

const bulletPoints = [
  "Configuração assistida sem custo adicional",
  "Suporte dedicado durante toda a implantação",
  "Demonstração personalizada para seu cenário",
];

export function FinalCTA() {
  return (
    <section
      id="agendar"
      className="relative overflow-hidden bg-brand-primary py-20"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(140,82,255,0.6), transparent)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-white md:text-4xl">
            Pronto para transformar sua operação?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Agende uma demonstração gratuita e veja como o IntegraERP pode
            simplificar sua gestão de manutenção.
          </p>
          <ul className="mt-8 flex flex-col gap-4">
            {bulletPoints.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-secondary" />
                <span className="text-gray-300">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
        >
          <div className="rounded-2xl border border-gray-700 bg-gray-900 p-8">
            <LeadForm variant="dark" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
