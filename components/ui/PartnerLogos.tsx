const partners = [
  "Shopify",
  "P&G",
  "Facebook",
  "Amazon",
  "Instagram",
];

export function PartnerLogos() {
  return (
    <div className="border-t border-b border-[var(--gray-border)] bg-[#fafafa] py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-wider text-[var(--gray-muted)]">
          Trusted by leading companies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {partners.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold text-[var(--gray-muted)] opacity-80"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
