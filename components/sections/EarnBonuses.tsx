import { Button } from "@/components/ui/Button";

export function EarnBonuses() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl">
              Tăng trưởng doanh thu và thương hiệu của bạn
            </h2>
            <p className="mt-6 text-lg text-[var(--gray-muted)]">
              Từ SEO, content marketing đến quảng cáo Google, Facebook, TikTok,
              chúng tôi xây dựng phễu chuyển đổi hoàn chỉnh để biến lượt truy
              cập thành khách hàng thực sự.
            </p>
            <div className="mt-8">
              <Button variant="primary" className="px-8 py-4 text-base">
                Đặt lịch tư vấn
              </Button>
            </div>
          </div>
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-64 w-full max-w-sm">
              {/* Stack of cards */}
              <div className="absolute right-0 top-0 h-44 w-72 rounded-2xl bg-gradient-to-br from-[var(--teal)] to-[var(--blue)] p-6 shadow-xl">
                <p className="font-mono text-lg text-white/90">
                  5214 4321 5678 4345
                </p>
              </div>
              <div className="absolute right-4 top-4 h-44 w-72 rounded-2xl bg-gradient-to-br from-[var(--pink)] to-orange-400 p-6 shadow-lg">
                <p className="font-mono text-lg text-white/90">
                  5214 4321 5678 4345
                </p>
              </div>
              <div className="absolute right-8 top-8 h-44 w-72 rounded-2xl bg-gray-300/80 p-6 shadow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
