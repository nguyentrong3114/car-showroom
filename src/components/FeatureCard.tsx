import { Feature } from "@/types";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <Card className="group border-border/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 text-center bg-card/50 backdrop-blur-xs">
      <CardContent className="pt-8 pb-6 px-6 flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-500">
          <span className="text-2xl text-primary">{feature.icon}</span>
        </div>
        <h3 className="text-lg font-semibold tracking-tight mb-2 group-hover:text-primary transition-colors">
          {feature.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {feature.description}
        </p>
      </CardContent>
    </Card>
  );
}
