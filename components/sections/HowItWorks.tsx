import { FileText, CreditCard, CheckSquare } from "lucide-react";
import { Card } from "@/components/ui/Card";

const steps = [
  {
    title: "Tư vấn & khám phá nhu cầu",
    description:
      "Chúng tôi lắng nghe mục tiêu kinh doanh, phân tích ngành hàng và chân dung khách hàng để đề xuất chiến lược phù hợp.",
    icon: <FileText className="h-8 w-8" />,
    gradient: "red" as const,
  },
  {
    title: "Lên chiến lược & kế hoạch",
    description:
      "Xây dựng lộ trình SEO, nội dung, thiết kế website và kế hoạch chạy quảng cáo đa kênh rõ ràng, đo lường được.",
    icon: <CreditCard className="h-8 w-8" />,
    gradient: "purple" as const,
  },
  {
    title: "Triển khai, tối ưu & báo cáo",
    description:
      "Đội ngũ chuyên gia triển khai, theo dõi số liệu real-time và tối ưu liên tục, gửi báo cáo định kỳ minh bạch.",
    icon: <CheckSquare className="h-8 w-8" />,
    gradient: "teal" as const,
  },
];

export function HowItWorks() {
  return (
    <section
      id="services"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-black sm:text-4xl">
          Quy trình triển khai dự án
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <Card
              key={step.title}
              title={step.title}
              description={step.description}
              icon={step.icon}
              gradient={step.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
