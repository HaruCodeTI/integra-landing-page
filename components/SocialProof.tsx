"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  initial: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Carlos Silva",
    role: "Diretor de Operações",
    company: "TechMed Solutions",
    quote:
      "Antes do IntegraERP, perdíamos OSs no WhatsApp e levávamos horas para montar relatórios. Hoje, tudo está centralizado e consigo acompanhar cada ordem de serviço em tempo real.",
    initial: "CS",
  },
  {
    name: "Ana Rodrigues",
    role: "Gerente Administrativa",
    company: "BioEquip Brasil",
    quote:
      "A gestão de estoque mudou completamente. Reduzimos em 40% os custos com peças paradas e nunca mais ficamos sem insumos críticos no momento da manutenção.",
    initial: "AR",
  },
  {
    name: "Roberto Mendes",
    role: "CEO",
    company: "MedService Pro",
    quote:
      "A produtividade da equipe de campo aumentou drasticamente. Com a agenda integrada e o app, os técnicos sabem exatamente para onde ir e o que levar.",
    initial: "RM",
  },
];

const metrics = [
  { value: "50+", label: "Empresas ativas" },
  { value: "10.000+", label: "OSs gerenciadas por mês" },
  { value: "98%", label: "Satisfação dos clientes" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function SocialProof() {
  return (
    <section id="depoimentos" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight md:text-4xl">
            Empresas que já transformaram sua operação
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={cardVariants}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <blockquote className="mb-6 flex-1 text-sm leading-relaxed text-brand-text-muted">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-brand-secondary">
                  {t.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-text">
                    {t.name}
                  </p>
                  <p className="text-xs text-brand-text-muted">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
        >
          <div className="grid gap-8 text-center md:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.label}>
                <p className="font-[family-name:var(--font-heading)] text-3xl font-extrabold text-brand-secondary">
                  {m.value}
                </p>
                <p className="mt-1 text-sm text-brand-text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
