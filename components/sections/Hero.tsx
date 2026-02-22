import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PartnerLogos } from "@/components/ui/PartnerLogos";

export function Hero() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-black sm:text-5xl lg:text-6xl">
              Giải pháp Marketing, SEO & Thiết kế Website trọn gói.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[var(--gray-muted)]">
              Chúng tôi giúp doanh nghiệp của bạn thu hút nhiều khách hàng hơn
              với chiến lược marketing tổng thể: SEO, thiết kế website chuẩn
              chuyển đổi và hệ thống quảng cáo đa kênh.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="primary" className="px-8 py-4 text-base">
                Nhận tư vấn miễn phí
              </Button>
              <Link
                href="#how-it-works"
                className="inline-flex items-center text-[var(--teal)] font-medium hover:underline"
              >
                Xem quy trình làm việc
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-[320px] w-full max-w-md sm:h-[400px]">
              {/* Gradient shapes background */}
              <div
                className="absolute inset-0 rounded-3xl opacity-90"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(236,72,153,0.2) 0%, rgba(139,92,246,0.2) 50%, rgba(20,184,166,0.2) 100%)",
                }}
              />
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[var(--pink)]/30 blur-3xl" />
              <div className="absolute bottom-20 left-0 h-32 w-32 rounded-full bg-[var(--purple)]/30 blur-3xl" />
              <div className="absolute right-10 top-1/2 h-24 w-24 rounded-full bg-[var(--teal)]/30 blur-2xl" />
              {/* Placeholder: person with cards - use image or illustration */}
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="h-48 w-64 rounded-2xl bg-gradient-to-br from-[var(--pink)] to-orange-400 p-6 shadow-xl">
                    <p className="text-left text-xs font-medium text-white/90">
                      Digital Marketing Suite
                    </p>
                    <p className="mt-4 font-mono text-lg text-white">
                      SEO • Ads • Website
                    </p>
                  </div>
                  <p className="text-sm text-[var(--gray-muted)]">
                    Minh họa hệ sinh thái marketing
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PartnerLogos />
    </section>
  );
}
