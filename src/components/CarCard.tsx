import { FeaturedCarCard } from "@/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FaGasPump, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

interface CarCardProps {
  car: FeaturedCarCard;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <Card className="group overflow-hidden border-border/50 hover:border-border hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 bg-card/80 backdrop-blur-xs">
      {/* Image area */}
      <div className="relative h-52 bg-gradient-to-br from-muted to-muted/60 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-7xl group-hover:scale-110 transition-transform duration-500">
            🚗
          </span>
        </div>
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {/* Year badge */}
        <Badge
          variant="secondary"
          className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-xs font-semibold"
        >
          <FaCalendarAlt className="mr-1 text-[10px]" />
          {car.year}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary transition-colors">
          {car.name}
        </h3>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <FaGasPump className="text-xs" />
            {car.fuel}
          </span>
        </div>
      </CardHeader>

      <CardContent className="pb-2">
        <div className="text-2xl font-bold text-primary tracking-tight">
          {car.price}
        </div>
      </CardContent>

      <CardFooter className="pt-2">
        <Button
          variant="outline"
          className="w-full group/btn rounded-lg font-medium"
        >
          Xem Chi Tiết
          <FaArrowRight className="ml-2 text-xs transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  );
}
