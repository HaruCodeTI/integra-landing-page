"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { LayoutDashboard, FileText, Wrench } from "lucide-react";

const features = [
  {
    id: "dashboard",
    title: "Visão Geral Centralizada",
    description: "Acompanhe orçamentos, OSs abertas e faturamento em tempo real.",
    imgSrc: "/images/product/dashboard-main@2x.webp",
    icon: LayoutDashboard,
  },
  {
    id: "os",
    title: "Ordem de Serviço",
    description: "Controle todo o ciclo de vida da manutenção, do recebimento à entrega.",
    imgSrc: "/images/product/dashboard-main@2x.webp", // Placeholder
    icon: Wrench,
  },
  {
    id: "orçamentos",
    title: "Orçamentos Ágeis",
    description: "Gere orçamentos profissionais em segundos e envie direto ao cliente.",
    imgSrc: "/images/product/dashboard-main@2x.webp", // Placeholder
    icon: FileText,
  }
];

export function ProductScreenshot() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((current) => (current + 1) % features.length);
          return 0;
        }
        return prev + 2; // ~5 seconds total duration
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isHovered, activeIndex]);

  return (

    <section id="modulos" className="bg-brand-bg py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight md:text-4xl">
            Conheça a interface
          </h2>
          <p className="mt-4 text-lg text-brand-text-muted">
            Interface limpa e intuitiva que sua equipe domina em minutos.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto max-w-5xl"
        >
          <div className="absolute -inset-8 -z-10 rounded-3xl bg-brand-secondary/20 blur-3xl" />

          <div className="overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="ml-4 flex-1 rounded-md bg-gray-200 px-4 py-1.5 text-center text-xs text-gray-500">
                app.integra-erp.app.br
              </div>
            </div>

            <div className="aspect-video bg-gradient-to-br from-brand-accent/40 via-white to-brand-secondary/10 p-8">
              <div className="flex h-full items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-sm text-brand-text-muted">
                  Screenshot do dashboard será inserido aqui
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
