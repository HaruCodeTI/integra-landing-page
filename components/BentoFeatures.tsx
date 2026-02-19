"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  BarChart3,
  Package,
  Users,
  Calendar,
  Receipt,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient: string;
  large?: boolean;
}

const features: Feature[] = [
  {
    icon: ClipboardList,
    title: "Ordens de Serviço",
    description:
      "Crie, acompanhe e finalize OSs do início ao fim, sem perder nenhum detalhe.",
    gradient: "from-purple-500 to-purple-600",
    large: true,
  },
  {
    icon: BarChart3,
    title: "Relatórios Gerenciais",
    description:
      "Dashboards em tempo real para tomar decisões com dados, não com achismo.",
    gradient: "from-blue-500 to-blue-600",
    large: true,
  },
  {
    icon: Package,
    title: "Gestão de Estoque",
    description:
      "Controle de peças e insumos com alertas de reposição automáticos.",
    gradient: "from-green-500 to-green-600",
  },
  {
    icon: Users,
    title: "CRM Integrado",
    description:
      "Todos os seus clientes, contratos e histórico em um só lugar.",
    gradient: "from-orange-500 to-orange-600",
  },
  {
    icon: Calendar,
    title: "Agenda e Visitas Técnicas",
    description:
      "Planeje rotas e agende visitas com visibilidade para toda a equipe.",
    gradient: "from-teal-500 to-teal-600",
  },
  {
    icon: Receipt,
    title: "Orçamentos e Vendas",
    description:
      "Gere orçamentos profissionais e acompanhe o funil comercial.",
    gradient: "from-pink-500 to-pink-600",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function BentoFeatures() {
  return (
    <section id="funcionalidades" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight md:text-4xl">
            Tudo em um só sistema
          </h2>
          <p className="mt-4 text-lg text-brand-text-muted">
            Funcionalidades completas para cada área da sua operação.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className={`group rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-brand-secondary/30 hover:shadow-lg ${
                  feature.large ? "md:col-span-2 md:p-8" : ""
                }`}
              >
                <div
                  className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${feature.gradient} p-3`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 font-[family-name:var(--font-heading)] text-lg font-bold">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-brand-text-muted">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
