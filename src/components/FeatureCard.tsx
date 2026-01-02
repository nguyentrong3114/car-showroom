import { Feature } from "@/types";

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="text-center p-6 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition">
      <div className="text-5xl mb-4">{feature.icon}</div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
        {feature.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">
        {feature.description}
      </p>
    </div>
  );
}

