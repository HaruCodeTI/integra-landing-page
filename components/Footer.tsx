const legalLinks = [
  { label: "Privacidade", href: "/privacidade" },
  { label: "Termos", href: "/termos" },
  { label: "Exclusão de Dados", href: "/exclusao-de-dados" },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between">
        <a
          href="#"
          className="flex items-center gap-0.5 font-[family-name:var(--font-heading)] text-lg font-extrabold"
        >
          <span className="text-brand-primary">Integra</span>
          <span className="text-brand-secondary">ERP</span>
        </a>

        <div className="flex flex-wrap items-center gap-6">
          {legalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-brand-text-muted transition-colors hover:text-brand-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-sm text-brand-text-muted">
          &copy; {new Date().getFullYear()} IntegraERP. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
