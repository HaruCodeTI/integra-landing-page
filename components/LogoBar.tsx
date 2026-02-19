"use client";

import { motion } from "framer-motion";

const companies = [
  "Hospital Samaritano",
  "Clínica São Lucas",
  "TechMed Solutions",
  "BioEquip Brasil",
  "MedService Pro",
  "Saúde Total",
];

export function LogoBar() {
  return (
    <section className="border-y border-gray-200 bg-white py-10">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-6"
        >
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-brand-text-muted">
            Empresas que confiam no IntegraERP
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {companies.map((name) => (
              <span
                key={name}
                className="rounded-full bg-gray-100 px-5 py-2 text-sm font-medium text-gray-500"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
