import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { useStore } from "@/components/store-provider";
import { getProductBySlug, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return {
      meta: [
        { title: `${product?.name ?? "Product"} — NOKSHA` },
        {
          name: "description",
          content:
            product?.description ??
            "Discover NOKSHA streetwear and accessories.",
        },
        {
          property: "og:title",
          content: `${product?.name ?? "Product"} — NOKSHA`,
        },
        {
          property: "og:description",
          content:
            product?.description ??
            "Discover NOKSHA streetwear and accessories.",
        },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);
  if (!product)
    return (
      <div className="container-wide py-24 text-center">
        <h1 className="font-display text-4xl uppercase">Piece not found.</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-primary px-6 py-3 text-xs font-bold text-primary-foreground"
        >
          BACK TO SHOP
        </Link>
      </div>
    );
  return <ProductDetails key={product.id} product={product} />;
}

function ProductDetails({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [size, setSize] = useState(product.sizes[0] ?? "One Size");
  const [color, setColor] = useState(product.colors[0] ?? "Default");
  const [quantity, setQuantity] = useState(1);
  const [view, setView] = useState<"full" | "detail">("full");
  const saved = wishlist.includes(product.id);

  return (
    <div className="container-wide py-5 md:py-10">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
            <img
              src={product.image}
              alt={`${product.name} — ${view === "full" ? "full view" : "detail view"}`}
              fetchPriority="high"
              width={1024}
              height={1280}
              className={cn(
                "h-full w-full object-cover transition-transform duration-500",
                view === "detail" && "scale-150",
              )}
            />
            <span className="absolute left-4 top-4 bg-background px-3 py-2 text-[10px] font-bold tracking-widest">
              {product.badge ?? "NOKSHA / 01"}
            </span>
          </div>
          <div className="mt-3 flex gap-3" aria-label="Product gallery">
            {(["full", "detail"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => setView(option)}
                className={cn(
                  "w-24 border p-1",
                  view === option && "border-foreground",
                )}
                aria-label={
                  option === "full"
                    ? "Show full product view"
                    : "Show product detail view"
                }
              >
                <span className="block aspect-[4/5] overflow-hidden">
                  <img
                    src={product.image}
                    alt=""
                    loading="lazy"
                    className={cn(
                      "size-full object-cover",
                      option === "detail" && "scale-150",
                    )}
                  />
                </span>
                <span className="mt-1 block text-[10px] uppercase">
                  {option === "full" ? "Full view" : "Detail crop"}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center py-4">
          <Link
            to="/shop"
            search={{ category: product.category }}
            className="eyebrow text-muted-foreground hover:underline"
          >
            {product.category}
          </Link>
          <h1 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-[-0.055em] sm:text-5xl">
            {product.name}
          </h1>
          <div className="mt-5 flex items-center gap-3">
            <p className="text-xl font-bold">{formatPrice(product.price)}</p>
            {product.compareAt && (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(product.compareAt)}
              </p>
            )}
          </div>
          <p className="mt-6 max-w-lg text-sm leading-7 text-muted-foreground">
            {product.description}
          </p>
          <div className="mt-8">
            <div className="flex justify-between">
              <p className="eyebrow">Select size</p>
              <span className="text-xs text-muted-foreground">Relaxed fit</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={cn(
                    "min-w-12 border px-3 py-3 text-xs font-semibold",
                    size === option && "bg-primary text-primary-foreground",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-7">
            <p className="eyebrow">
              Color: <span className="text-muted-foreground">{color}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setColor(option)}
                  aria-pressed={color === option}
                  className={cn(
                    "border px-4 py-2.5 text-xs",
                    color === option &&
                      "border-foreground bg-secondary font-semibold",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 flex gap-2">
            <div className="flex h-14 items-center border">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="grid h-full w-11 place-items-center"
                aria-label="Decrease quantity"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center text-sm">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(Math.min(10, quantity + 1))}
                className="grid h-full w-11 place-items-center"
                aria-label="Increase quantity"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                addToCart({ productId: product.id, size, color, quantity });
              }}
              className="flex h-14 flex-1 items-center justify-center gap-3 bg-primary px-4 text-xs font-bold text-primary-foreground"
            >
              <ShoppingBag className="size-4" /> ADD TO BAG
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Save to wishlist"
              className="grid size-14 place-items-center border"
            >
              <Heart className={cn("size-5", saved && "fill-foreground")} />
            </button>
          </div>
          <div className="mt-9 border-t">
            {product.details.map((detail, index) => (
              <div key={detail} className="flex gap-5 border-b py-4 text-sm">
                <span className="text-[10px] text-muted-foreground">
                  0{index + 1}
                </span>
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
