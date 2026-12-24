import Link from "next/link";
import { featuredProducts } from "./data";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="bg-[#f5f0e7] px-5 py-20 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1080px]">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="mb-3 block text-[10px] tracking-[3px] text-[#9b907e]">
              02 — OUR SELECTION
            </span>

            <h2 className="font-serif text-[38px] leading-none tracking-[-1.8px] text-[#29231d] sm:text-[44px] md:text-[48px]">
              Objects of distinction
            </h2>
          </div>

          <div className="felx flex-col mx-0">
            <p className="max-w-[350px] text-[12px] leading-6 text-[#898174] md:text-right">
              Most loved pieces, each made in small batches by independent
              craftspeople.
            </p>
            <Link className="text-[#898174] md:text-right" href={"/products"}>
              view all products
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts
            .filter((product) => product.isPublished)
            .map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
        </div>
      </div>
    </section>
  );
}
