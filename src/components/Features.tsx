import { Feature } from "@/types";
import FeatureCard from "./FeatureCard";
import { Badge } from "@/components/ui/badge";
import { HiShieldCheck } from "react-icons/hi2";

interface FeaturesProps {
  features: Feature[];
}

export default function Features({ features }: FeaturesProps) {
  return (
    <section id="services" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-14">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold tracking-wider uppercase"
          >
            <HiShieldCheck className="mr-1" />
            Dịch Vụ
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Tại Sao Chọn Chúng Tôi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dịch vụ chuyên nghiệp, uy tín, và tận tâm vì khách hàng
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
