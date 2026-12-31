import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";
import { z } from "zod";

import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  audiences,
  categories,
  matchesAudience,
  products,
} from "@/data/products";

const searchSchema = z.object({
  category: z.string().optional(),
  audience: z.string().optional(),
  q: z.string().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/shop")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Shop All — NOKSHA" },
      {
        name: "description",
        content:
          "Shop NOKSHA tees, shirts, hoodies, watches, sunglasses, wallets and accessories.",
      },
      { property: "og:title", content: "Shop All — NOKSHA" },
      {
        property: "og:description",
        content: "Find your next fit in the full NOKSHA collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = categories.includes(
    search.category as (typeof categories)[number],
  )
    ? search.category
    : "All";
  const activeAudience =
    audiences.find((audience) => audience === search.audience) ?? "All";
  const sort = search.sort ?? "featured";
  const visible = useMemo(() => {
    const query = (search.q ?? "").trim().toLowerCase();
    const filtered = products.filter(
      (product) =>
        matchesAudience(product, activeAudience) &&
        (activeCategory === "All" || product.category === activeCategory) &&
        (!query ||
          `${product.name} ${product.category} ${product.colors.join(" ")}`
            .toLowerCase()
            .includes(query)),
    );
    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return products.indexOf(a) - products.indexOf(b);
    });
  }, [activeAudience, activeCategory, search.q, sort]);

  function update(values: {
    category?: string | undefined;
    q?: string | undefined;
    sort?: string | undefined;
  }) {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, ...values }),
      replace: true,
    });
  }

  return (
    <div className="container-wide py-10 md:py-16">
      <p className="eyebrow text-muted-foreground">NOKSHA / Full collection</p>
      <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h1 className="font-display text-5xl uppercase tracking-[-0.065em] sm:text-7xl">
          Find your fit.
        </h1>
        <p className="text-sm text-muted-foreground">
          {visible.length} pieces / Drop 01
        </p>
      </div>
      <div className="mt-10 grid gap-3 border-t py-4 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search.q ?? ""}
            onChange={(event) => update({ q: event.target.value || undefined })}
            placeholder="Search the collection"
            aria-label="Search this catalog"
            className="h-11 rounded-none border-0 bg-secondary pl-10 shadow-none"
          />
        </div>
        <Select value={sort} onValueChange={(value) => update({ sort: value })}>
          <SelectTrigger className="h-11 rounded-none">
            <SlidersHorizontal className="mr-2 size-4" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-low">Price: low to high</SelectItem>
            <SelectItem value="price-high">Price: high to low</SelectItem>
            <SelectItem value="name">Name</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <section className=" pb-5" aria-label="Filter by product type">
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {(["All", ...categories] as const).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() =>
                update({
                  category: category === "All" ? undefined : category,
                })
              }
              className={`shrink-0 border px-4 py-2 text-xs font-semibold ${activeCategory === category ? "bg-primary text-primary-foreground" : "bg-background"}`}
            >
              {category === "All" ? "All types" : category}
            </button>
          ))}
        </div>
      </section>
      {visible.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <h2 className="font-display text-3xl uppercase">
            {activeAudience === "Womens" || activeAudience === "Kids"
              ? `No ${activeAudience} pieces yet.`
              : activeCategory !== "All"
                ? `No ${activeCategory} pieces yet.`
                : "No match."}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Try another product type or clear your search.
          </p>
          <button
            type="button"
            onClick={() => void navigate({ to: ".", search: {} })}
            className="mt-6 bg-primary px-6 py-3 text-xs font-bold text-primary-foreground"
          >
            CLEAR FILTERS
          </button>
        </div>
      )}
    </div>
  );
}
