import { Apple, Play } from "lucide-react";

export function DownloadApp() {
  return (
    <section className="bg-slate-100 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-black sm:text-4xl">
            Nhận bộ tài liệu marketing miễn phí
          </h2>
          <p className="mt-6 text-lg text-[var(--gray-muted)]">
            Tổng hợp case study, checklist SEO, mẫu kế hoạch chạy quảng cáo và
            template báo cáo để bạn có thể bắt đầu tối ưu marketing ngay hôm
            nay.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--gray-border)] bg-white px-6 py-4 font-medium text-black shadow-sm transition-colors hover:bg-gray-50"
            >
              <Play className="h-6 w-6" />
              Xem portfolio & case study
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--gray-border)] bg-white px-6 py-4 font-medium text-black shadow-sm transition-colors hover:bg-gray-50"
            >
              <Apple className="h-6 w-6" />
              Tải bảng giá chi tiết
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
