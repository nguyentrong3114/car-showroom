import { FeaturedCarCard } from "@/types";
import CarCard from "./CarCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FaArrowRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

interface FeaturedCarsProps {
  cars: FeaturedCarCard[];
}

export default function FeaturedCars({ cars }: FeaturedCarsProps) {
  return (
    <section id="cars" className="py-24 bg-background relative">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-muted/50 via-transparent to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center mb-14">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold tracking-wider uppercase"
          >
            <HiSparkles className="mr-1" />
            Nổi Bật
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Xe Nổi Bật
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Những mẫu xe được yêu thích nhất tại showroom của chúng tôi
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="rounded-xl font-medium">
            Xem Tất Cả Xe
            <FaArrowRight className="ml-2 text-sm" />
          </Button>
        </div>
      </div>
    </section>
  );
}
