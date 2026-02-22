"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const companyLinks = [
  { href: "#", label: "Trang chủ" },
  { href: "#about", label: "Giới thiệu" },
  { href: "#services", label: "Dịch vụ" },
  { href: "#projects", label: "Dự án" },
  { href: "#", label: "Tuyển dụng" },
];

const helpLinks = [
  { href: "#", label: "Customer Support" },
  { href: "#", label: "Terms & Conditions" },
  { href: "#", label: "Privacy Policy" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="bg-white border-t border-[var(--gray-border)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-xl font-bold text-black">
              GetPay
            </Link>
            <ul className="mt-6 space-y-3 text-sm text-[var(--gray-muted)]">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                (789) 555-1234
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                email@example.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                457 Washington Ave. Memphis, Kentucky 33458
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-black">Company</h3>
            <ul className="mt-4 space-y-2">
              {companyLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-[var(--gray-muted)] hover:text-black"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-black">Help</h3>
            <ul className="mt-4 space-y-2">
              {helpLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-[var(--gray-muted)] hover:text-black"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-black">
              Đăng ký nhận bản tin marketing
            </h3>
            <p className="mt-2 text-sm text-[var(--gray-muted)]">
              Nhận bài viết chuyên sâu, case study và xu hướng marketing mới
              nhất mỗi tuần.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 rounded-lg border border-[var(--gray-border)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--teal)]"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="rounded-lg bg-[var(--teal)] px-4 py-3 font-medium text-white transition-colors hover:bg-[var(--teal-dark)]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-[var(--gray-border)] pt-8 text-center text-sm text-[var(--gray-muted)]">
          Copyright GetPay 2024. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
