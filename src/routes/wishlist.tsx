import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { products } from "@/data/products";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Saved Items — NOKSHA" },
      {
        name: "description",
        content: "Your saved NOKSHA pieces, all in one place.",
      },
      { property: "og:title", content: "Saved Items — NOKSHA" },
      {
        property: "og:description",
        content: "Come back to your favourite NOKSHA pieces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist, storeReady } = useStore();
  if (!storeReady)
    return (
      <div className="container-wide py-24" role="status">
        Loading your saved items…
      </div>
    );
  const saved = products.filter((product) => wishlist.includes(product.id));
  return (
    <div className="container-wide py-12 md:py-20">
      <p className="eyebrow text-muted-foreground">Your edit</p>
      <h1 className="mt-4 font-display text-5xl uppercase tracking-[-0.06em] md:text-7xl">
        Saved for later.
      </h1>
      {saved.length ? (
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-5">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center border-y py-20 text-center mt-10">
          <Heart className="size-10 stroke-1" />
          <h2 className="mt-6 font-display text-2xl uppercase">
            Your edit is empty.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Tap the heart on any piece to keep it here.
          </p>
          <Link
            to="/shop"
            className="mt-7 bg-primary px-6 py-3 text-xs font-bold text-primary-foreground"
          >
            DISCOVER THE DROP
          </Link>
        </div>
      )}
    </div>
  );
}
