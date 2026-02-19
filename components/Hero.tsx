"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";

export function Hero() {
  return (
    <section
      className="relative min-h-screen overflow-hidden pt-24 pb-16"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(140,82,255,0.15), transparent), radial-gradient(ellipse 60% 50% at 80% 30%, rgba(219,206,245,0.4), transparent), radial-gradient(ellipse 90% 80% at 50% 50%, rgba(248,248,248,1), transparent)",
      }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h1 className="font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Gestão completa para{" "}
            <span className="text-brand-secondary">
              manutenção de equipamentos médicos
            </span>
          </h1>
          <p className="max-w-lg text-lg text-brand-text-muted">
            O sistema ERP que organiza suas ordens de serviço, estoque, equipe
            técnica e clientes em uma única plataforma inteligente.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#agendar"
              className="inline-flex items-center gap-2 rounded-[var(--brand-radius)] bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
            >
              Agendar Demonstração
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#funcionalidades"
              className="inline-flex items-center gap-2 rounded-[var(--brand-radius)] border border-gray-300 px-6 py-3.5 text-sm font-semibold text-brand-text transition-colors hover:border-brand-secondary hover:text-brand-secondary"
            >
              Conhecer Funcionalidades
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
            <h2 className="mb-6 font-[family-name:var(--font-heading)] text-xl font-bold text-brand-text">
              Agende sua demonstração gratuita
            </h2>
            <LeadForm variant="light" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
