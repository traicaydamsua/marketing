import { LayoutGrid, Wallet, Shield } from "lucide-react";
import { Card } from "@/components/ui/Card";

const features = [
  {
    title: "Chiến lược dựa trên dữ liệu",
    description:
      "Quyết định marketing được đưa ra dựa trên số liệu thực tế: hành vi người dùng, chi phí/lead, doanh thu và lợi nhuận.",
    icon: <LayoutGrid className="h-8 w-8" />,
    gradient: "red" as const,
  },
  {
    title: "Đội ngũ chuyên gia đa lĩnh vực",
    description:
      "Team SEO, content, thiết kế, media và performance marketing cùng phối hợp để tạo nên giải pháp tổng thể.",
    icon: <Wallet className="h-8 w-8" />,
    gradient: "purple" as const,
  },
  {
    title: "Theo dõi & tối ưu liên tục",
    description:
      "Không chạy rồi để đó: chiến dịch được giám sát hàng ngày, test A/B và tối ưu để mang lại nhiều khách hàng hơn với chi phí tốt hơn.",
    icon: <Shield className="h-8 w-8" />,
    gradient: "teal" as const,
  },
];

export function WhyDifferent() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-black sm:text-4xl">
          Vì sao khách hàng chọn chúng tôi
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              gradient={feature.gradient}
              learnMore
            />
          ))}
        </div>
      </div>
    </section>
  );
}
