import { HeroCarousel } from "../ui/Carousel";
import ProductGrid from "@/features/products/ProductGrid.tsx";
import { Reviews } from "@/features/reviews/Reviews";
import Newsletter from "@/features/contact/Newsletter";

export default function Home() {
  return (
    <div className="space-y-4">
      <HeroCarousel />
      <ProductGrid limit={5} />
      <Reviews />
      <Newsletter />
    </div>
  );
}
