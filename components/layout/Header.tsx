"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Megaphone, Globe, Image, Search } from "lucide-react";

const navLinks = [
  { href: "#", label: "Trang chủ" },
  { href: "#services", label: "Dịch vụ" },
  { href: "#pricing", label: "Bảng giá" },
  { href: "#projects", label: "Dự án" },
  { href: "#contact", label: "Liên hệ" },
];

const serviceSubmenu = [
  { href: "#services-ads", label: "Chạy quảng cáo", icon: Megaphone },
  { href: "#services-web", label: "Thiết kế website", icon: Globe },
  { href: "#services-photo", label: "Chỉnh sửa ảnh", icon: Image },
  { href: "#services-seo", label: "Tư vấn SEO", icon: Search },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--gray-border)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-black">
          GetPay
        </Link>

        <div className="flex items-center gap-6 md:gap-8">
          <nav
            className="hidden h-16 items-center gap-6 md:flex md:gap-8"
            aria-label="Main"
          >
            {navLinks.map(({ href, label }) => {
              if (label === "Dịch vụ") {
                return (
                  <div key={label} className="relative flex h-full items-center group">
                    <Link
                      href={href}
                      className="text-sm font-medium text-[var(--gray-muted)] transition-colors hover:text-black"
                    >
                      {label}
                    </Link>
                    <div className="absolute left-0 top-full z-20 w-60 rounded-2xl border border-[var(--gray-border)] bg-white py-2 text-sm shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15),0_0_0_1px_rgba(0,0,0,0.04)] opacity-0 transition-all duration-200 ease-out [-webkit-backface-visibility:hidden] [backface-visibility:hidden] group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto translate-y-2 group-hover:translate-y-0 scale-[0.98] group-hover:scale-100">
                      {/* Mũi tên tam giác hướng lên */}
                      <div className="absolute left-6 top-0 -translate-y-1/2">
                        <div className="h-0 w-0 border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent border-b-white drop-shadow-[0_-1px_0_rgba(0,0,0,0.08)]" />
                      </div>
                      <div className="pt-3 pb-1">
                        {serviceSubmenu.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              className="group/item flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] text-[var(--gray-muted)] transition-colors hover:bg-slate-50 hover:text-black"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[var(--teal)] transition-colors group-hover/item:bg-[var(--teal)] group-hover/item:text-white">
                                <Icon className="h-4 w-4" strokeWidth={2} />
                              </span>
                              <span className="font-medium">{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={label}
                  href={href}
                  className="text-sm font-medium text-[var(--gray-muted)] transition-colors hover:text-black"
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="rounded p-2 text-black md:hidden"
            onClick={() => {
              setMobileOpen((o) => !o);
              if (mobileOpen) setMobileServicesOpen(false);
            }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--gray-border)] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map(({ href, label }) => (
              <div key={label} className="flex flex-col">
                {label === "Dịch vụ" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((o) => !o)}
                      className="flex w-full items-center justify-between rounded-lg px-1 py-2.5 text-left text-sm font-semibold text-black transition-colors hover:bg-gray-50"
                      aria-expanded={mobileServicesOpen}
                      aria-controls="mobile-services-submenu"
                      id="mobile-services-trigger"
                    >
                      {label}
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--gray-muted)] transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                    <div
                      id="mobile-services-submenu"
                      role="region"
                      aria-labelledby="mobile-services-trigger"
                      className={`overflow-hidden transition-[grid-template-rows] duration-200 ease-out ${mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                      style={{ display: "grid" }}
                    >
                      <div className="min-h-0">
                        <div className="rounded-xl border border-[var(--gray-border)] bg-slate-50/80 p-2">
                          {serviceSubmenu.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.label}
                                href={item.href}
                                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-[var(--gray-muted)] transition-colors active:bg-white hover:bg-white hover:text-black"
                                onClick={() => setMobileOpen(false)}
                              >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[var(--teal)] shadow-sm">
                                  <Icon className="h-4 w-4" strokeWidth={2} />
                                </span>
                                {item.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={href}
                    className="rounded-lg px-1 py-2.5 text-sm font-medium text-[var(--gray-muted)] transition-colors hover:text-black"
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
