import { Heart, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useStore } from "@/components/store-provider";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(product.id);
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : null;

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        </Link>
        <div className="absolute left-3 top-3 flex gap-2">
          {product.badge && (
            <span className="bg-primary px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-primary-foreground">
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="bg-accent px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-accent-foreground">
              -{discount}%
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/90 backdrop-blur transition-transform hover:scale-105"
        >
          <Heart className={cn("size-4", saved && "fill-foreground")} />
        </button>
        <button
          type="button"
          onClick={() =>
            addToCart({
              productId: product.id,
              size: product.sizes[0] ?? "One Size",
              color: product.colors[0] ?? "Default",
              quantity: 1,
            })
          }
          className="absolute bottom-3 right-3 flex h-10 items-center gap-2 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:px-4"
          aria-label={`Quick add ${product.name} to bag`}
        >
          <Plus className="size-4" />{" "}
          <span className="hidden sm:inline">QUICK ADD</span>
        </button>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 pt-4">
        <div className="min-w-0">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {product.category}
          </p>
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="text-sm font-semibold leading-tight hover:underline"
          >
            {product.name}
          </Link>
        </div>
        <div className="text-right text-sm font-semibold">
          <p>{formatPrice(product.price)}</p>
          {product.compareAt && (
            <p className="mt-1 text-xs font-normal text-muted-foreground line-through">
              {formatPrice(product.compareAt)}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
