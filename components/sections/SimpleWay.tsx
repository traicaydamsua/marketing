import { Button } from "@/components/ui/Button";

export function SimpleWay() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="flex h-full items-center justify-center">
                <div className="text-center text-[var(--gray-muted)]">
                  <p className="text-lg">Image: person with tablet</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[var(--pink)]/20 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-[var(--teal)]/20 blur-2xl" />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold leading-tight text-black sm:text-4xl">
              Thiết kế website chuẩn SEO, tối ưu chuyển đổi
            </h2>
            <p className="mt-6 text-lg text-[var(--gray-muted)]">
              Website không chỉ đẹp mà còn phải tối ưu trải nghiệm người dùng,
              tốc độ tải trang và cấu trúc chuẩn SEO để khách hàng dễ tìm thấy
              bạn trên Google.
            </p>
            <div className="mt-8">
              <Button variant="primary" className="px-8 py-4 text-base">
                Xem dịch vụ thiết kế website
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
