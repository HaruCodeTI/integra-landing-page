"use client";

import { useState } from "react";
import { leadSchema, type LeadFormData } from "@/lib/validations";
import { Send, Loader2, CheckCircle } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function LeadForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  function formatPhone(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7)
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }

  function handleChange(field: keyof LeadFormData, value: string) {
    const newValue = field === "phone" ? formatPhone(value) : value;
    setFormData((prev) => ({ ...prev, [field]: newValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});

    const result = leadSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof LeadFormData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-8 text-center">
        <CheckCircle
          className={`h-12 w-12 ${variant === "dark" ? "text-green-400" : "text-green-600"}`}
        />
        <h3
          className={`text-xl font-semibold font-[family-name:var(--font-heading)] ${
            variant === "dark" ? "text-white" : "text-brand-text"
          }`}
        >
          Demonstração agendada!
        </h3>
        <p className={variant === "dark" ? "text-gray-300" : "text-brand-text-muted"}>
          Nossa equipe entrará em contato em breve.
        </p>
      </div>
    );
  }

  const isDark = variant === "dark";
  const inputClass = `w-full rounded-[var(--brand-radius)] border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 ${
    isDark
      ? "border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:ring-brand-secondary"
      : "border-gray-200 bg-white text-brand-text placeholder-gray-400 focus:ring-brand-secondary"
  }`;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {(["name", "email", "phone", "company"] as const).map((field) => {
        const labels: Record<keyof LeadFormData, string> = {
          name: "Nome completo",
          email: "E-mail",
          phone: "Telefone / WhatsApp",
          company: "Nome da empresa",
        };
        const placeholders: Record<keyof LeadFormData, string> = {
          name: "Seu nome completo",
          email: "seu@email.com",
          phone: "(11) 99999-9999",
          company: "Sua empresa",
        };
        const types: Record<keyof LeadFormData, string> = {
          name: "text",
          email: "email",
          phone: "tel",
          company: "text",
        };
        return (
          <div key={field}>
            <label
              htmlFor={field}
              className={`mb-1.5 block text-sm font-medium ${
                isDark ? "text-gray-200" : "text-brand-text"
              }`}
            >
              {labels[field]}
            </label>
            <input
              id={field}
              type={types[field]}
              value={formData[field]}
              onChange={(e) => handleChange(field, e.target.value)}
              placeholder={placeholders[field]}
              className={`${inputClass} ${errors[field] ? "border-red-500 focus:ring-red-500" : ""}`}
            />
            {errors[field] && (
              <p className="mt-1 text-xs text-red-500">{errors[field]}</p>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 flex items-center justify-center gap-2 rounded-[var(--brand-radius)] bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-gray-800 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {status === "submitting"
          ? "Enviando..."
          : "Agendar Minha Demo Gratuita"}
      </button>

      {status === "error" && (
        <p className="text-center text-sm text-red-500">
          Erro ao enviar. Tente novamente.
        </p>
      )}

      <p
        className={`text-center text-xs ${isDark ? "text-gray-400" : "text-brand-text-muted"}`}
      >
        Sem compromisso. Demonstração personalizada de 30 minutos.
      </p>
    </form>
  );
}
