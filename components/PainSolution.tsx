"use client";

import { motion } from "framer-motion";
import {
  FileSpreadsheet,
  AlertTriangle,
  PackageOpen,
  CalendarOff,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface PainItem {
  icon: LucideIcon;
  pain: string;
  solution: string;
}

const items: PainItem[] = [
  {
    icon: FileSpreadsheet,
    pain: "Planilhas espalhadas que ninguém atualiza",
    solution: "Dados centralizados e sempre atualizados em tempo real",
  },
  {
    icon: AlertTriangle,
    pain: "Ordens de serviço perdidas em papel ou WhatsApp",
    solution: "OSs digitais com rastreio completo do início ao fim",
  },
  {
    icon: PackageOpen,
    pain: "Sem visibilidade do estoque de peças",
    solution: "Controle de estoque com alertas automáticos de reposição",
  },
  {
    icon: CalendarOff,
    pain: "Equipe externa sem controle de agenda",
    solution: "Agenda integrada com visitas técnicas planejadas",
  },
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

export function PainSolution() {
  return (
    <section className="bg-brand-bg py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight md:text-4xl">
            Você ainda gerencia sua empresa assim?
          </h2>
          <p className="mt-4 text-lg text-brand-text-muted">
            O IntegraERP foi feito para resolver exatamente isso.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.pain}
                variants={cardVariants}
                className="rounded-2xl border border-gray-100 bg-white p-6"
              >
                <div className="mb-4 inline-flex rounded-xl bg-red-50 p-3">
                  <Icon className="h-6 w-6 text-red-500" />
                </div>
                <p className="text-brand-text line-through decoration-red-400 decoration-2">
                  {item.pain}
                </p>
                <div className="my-3 flex items-center gap-2 text-brand-text-muted">
                  <ArrowRight className="h-4 w-4 shrink-0 text-green-500" />
                </div>
                <p className="font-medium text-green-700">{item.solution}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
