import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { categories, products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NOKSHA — Premium Streetwear for Bangladesh" },
      {
        name: "description",
        content:
          "Oversized tees, relaxed shirts, heavyweight hoodies and sharp accessories. Discover NOKSHA Drop 01.",
      },
      {
        property: "og:title",
        content: "NOKSHA — Premium Streetwear for Bangladesh",
      },
      {
        property: "og:description",
        content:
          "Elevated essentials. Zero copy-paste energy. Shop NOKSHA Drop 01.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const accessories = products.filter((product) =>
    ["Watches", "Sunglasses", "Wallets", "Accessories"].includes(
      product.category,
    ),
  );

  return (
    <div className="overflow-hidden">
      <section className="container-wide grid min-h-[calc(100svh-7rem)] gap-8 py-5 md:grid-cols-[1.08fr_0.92fr] md:gap-10 md:py-8">
        <div className="hero-enter relative flex flex-col justify-between py-5 md:py-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="size-2 bg-accent" />
              <p className="eyebrow">Drop 01 / New season</p>
            </div>
            <h1 className="mt-8 font-display text-[clamp(4rem,9.6vw,9.8rem)] uppercase leading-[0.83] tracking-[-0.075em] md:mt-12">
              Own the
              <br />
              <span className="relative">
                ordinary
                <span className="absolute -right-2 bottom-1 size-3 bg-accent md:size-5" />
              </span>
            </h1>
          </div>
          <div className="mt-10 max-w-lg md:mt-16">
            <p className="max-w-md text-base leading-7 text-muted-foreground md:text-lg">
              Elevated essentials. Heavyweight fabrics. Zero copy-paste energy.
              Made for the way you move.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="group inline-flex h-14 items-center gap-8 bg-primary px-7 text-xs font-bold text-primary-foreground transition-transform hover:-translate-y-1"
              >
                SHOP THE DROP{" "}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/shop"
                search={{ category: "Shirts" }}
                className="inline-flex h-14 items-center gap-5 border border-foreground px-7 text-xs font-bold transition-colors hover:bg-secondary"
              >
                EXPLORE SHIRTS
              </Link>
            </div>
          </div>
          <a
            href="#new-drop"
            className="mt-12 hidden w-fit items-center gap-3 text-[10px] font-semibold tracking-[0.15em] text-muted-foreground md:flex"
          >
            <ArrowDown className="size-4" /> SCROLL TO DISCOVER
          </a>
        </div>
        <div className="hero-image-enter relative min-h-[55vh] overflow-hidden bg-secondary md:min-h-0">
          <img
            src="/images/noksha-hero.jpg"
            alt="Two Bangladeshi men wearing NOKSHA monochrome streetwear"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-0 left-0 bg-accent px-5 py-4 text-accent-foreground">
            <p className="eyebrow">NOKSHA / 2026</p>
            <p className="mt-1 text-xs font-medium">A new uniform for Dhaka.</p>
          </div>
          <p className="absolute right-4 top-5 text-[10px] font-bold tracking-[0.18em] text-primary-foreground [writing-mode:vertical-rl]">
            EST. IN THE STREETS — 01
          </p>
        </div>
      </section>

      <div className="bg-accent text-accent-foreground">
        <div className="container-wide flex items-center justify-between gap-5 overflow-hidden py-4 text-[10px] font-bold tracking-[0.13em] md:text-xs">
          <span>OVERSIZED TEES</span>
          <span className="text-foreground/30">✦</span>
          <span className="hidden sm:inline">HEAVYWEIGHT HOODIES</span>
          <span className="hidden sm:inline text-foreground/30">✦</span>
          <span>EVERYDAY ARMOUR</span>
          <span className="text-foreground/30">✦</span>
          <span className="hidden md:inline">MADE TO MOVE</span>
        </div>
      </div>

      <section id="new-drop" className="container-wide py-20 md:py-28">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-muted-foreground">01 / Just landed</p>
              <h2 className="mt-4 font-display text-4xl uppercase leading-none tracking-[-0.055em] sm:text-6xl md:text-7xl">
                The new uniform.
              </h2>
            </div>
            <Link
              to="/shop"
              className="group hidden items-center gap-3 border-b border-foreground pb-2 text-xs font-bold sm:flex"
            >
              VIEW ALL{" "}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-14 md:grid-cols-4 md:gap-x-5">
          {products.slice(0, 4).map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
        <Link
          to="/shop"
          className="mt-10 flex h-12 items-center justify-center border text-xs font-bold sm:hidden"
        >
          SHOP ALL PIECES
        </Link>
      </section>

      <section className="border-y">
        <div className="container-wide grid md:grid-cols-[0.8fr_1.2fr]">
          <div className="py-14 md:py-20">
            <p className="eyebrow text-muted-foreground">02 / Find your lane</p>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-[-0.055em] md:text-5xl">
              Shop by mood.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Clean lines, quiet confidence, and pieces that work harder
              together.
            </p>
          </div>
          <div className="md:border-l">
            {categories.slice(0, 6).map((category, index) => (
              <Link
                key={category}
                to="/shop"
                search={{ category }}
                className="group flex items-center justify-between border-t py-5 md:px-8 md:py-6"
              >
                <div className="flex items-center gap-5">
                  <span className="text-[10px] text-muted-foreground">
                    0{index + 1}
                  </span>
                  <span className="font-display text-xl uppercase tracking-tight md:text-2xl">
                    {category}
                  </span>
                </div>
                <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-wide grid items-stretch gap-0 py-0 lg:grid-cols-2">
          <Reveal className="relative min-h-[60vh] overflow-hidden lg:min-h-[760px]">
            <img
              src="/images/collection-urban.jpg"
              alt="NOKSHA white boxy shirt styled on the streets of Dhaka"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <p className="absolute left-5 top-5 bg-background px-3 py-2 text-[10px] font-bold tracking-[0.15em] text-foreground">
              EDITORIAL / 001
            </p>
          </Reveal>
          <div className="flex flex-col justify-center py-16 lg:pl-20 lg:pr-8">
            <Reveal>
              <p className="eyebrow text-accent">The city edit</p>
              <h2 className="mt-6 font-display text-[clamp(3.5rem,7vw,7rem)] uppercase leading-[0.88] tracking-[-0.065em]">
                Not made
                <br />
                to blend in.
              </h2>
              <p className="mt-7 max-w-md text-base leading-7 text-primary-foreground/60">
                A little structure. A little chaos. Built around breathable
                layers and relaxed shapes for days that never stay in one place.
              </p>
              <Link
                to="/shop"
                search={{ category: "Shirts" }}
                className="mt-9 inline-flex h-14 w-fit items-center gap-10 bg-accent px-7 text-xs font-bold text-accent-foreground"
              >
                SHOP THE CITY EDIT <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-wide py-20 md:py-28">
        <Reveal>
          <p className="eyebrow text-muted-foreground">03 / Final touches</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-4xl uppercase leading-none tracking-[-0.055em] sm:text-6xl">
              Details talk.
            </h2>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Low-key pieces. High-impact energy. Finish the fit your way.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">
          {accessories.map((product, index) => (
            <Reveal key={product.id} delay={index * 80}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t">
        <div className="container-wide grid py-14 md:grid-cols-3 md:py-0">
          {[
            [
              "01",
              "Cash on Delivery",
              "Order first. Pay when your pieces reach your door.",
            ],
            [
              "02",
              "Free delivery over ৳3,000",
              "Simple shipping across Bangladesh, with no surprises.",
            ],
            [
              "03",
              "Track every step",
              "Sign in for order history or track a guest order securely.",
            ],
          ].map(([number, title, copy]) => (
            <div
              key={number}
              className="border-b py-8 last:border-0 md:border-b-0 md:border-r md:px-8 md:py-14 md:first:pl-0 md:last:border-r-0"
            >
              <span className="text-xs font-bold text-muted-foreground">
                {number}
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                {copy}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
