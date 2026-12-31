import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useStore } from "@/components/store-provider";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function SearchDialog() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products.slice(0, 4);
    return products
      .filter((product) =>
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalized),
      )
      .slice(0, 6);
  }, [query]);

  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent className="top-[12%] max-w-2xl translate-y-0 gap-0 overflow-hidden rounded-none border-foreground/20 p-0">
        <DialogHeader className="border-b p-5 text-left">
          <DialogTitle className="font-display text-2xl uppercase tracking-tight">
            Find your next fit
          </DialogTitle>
          <DialogDescription>
            Search apparel, watches, sunglasses and more.
          </DialogDescription>
        </DialogHeader>
        <div className="relative border-b">
          <Search className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “hoodie” or “black”"
            aria-label="Search products"
            className="h-16 rounded-none border-0 pl-14 text-base shadow-none focus-visible:ring-0"
          />
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-3">
          <p className="eyebrow px-2 py-3 text-muted-foreground">
            {query ? `${results.length} results` : "Popular right now"}
          </p>
          {results.length === 0 ? (
            <div className="px-3 py-10 text-center">
              <p className="font-semibold">No matches yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try a product type or a simpler search.
              </p>
            </div>
          ) : (
            results.map((product) => (
              <Link
                key={product.id}
                to="/product/$slug"
                params={{ slug: product.slug }}
                onClick={() => setSearchOpen(false)}
                className="group grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 p-2 transition-colors hover:bg-secondary"
              >
                <img
                  src={product.image}
                  alt=""
                  className="aspect-[4/5] w-16 object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {product.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {product.category} · {formatPrice(product.price)}
                  </p>
                </div>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
