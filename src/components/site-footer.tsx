import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-wide py-12 md:py-16">
        <div className="grid gap-12 border-b border-primary-foreground/20 pb-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link to="/" className="font-display text-4xl tracking-[-0.07em]">
              NOKSHA<span className="text-accent">.</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/60">
              Premium everyday streetwear for the next generation of Bangladesh.
              Less noise. More you.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-5 text-primary-foreground/50">Shop</p>
            <div className="flex flex-col items-start gap-3 text-sm">
              <Link to="/shop" className="hover:underline">
                New arrivals
              </Link>
              <Link
                to="/shop"
                search={{ category: "T-Shirts" }}
                className="hover:underline"
              >
                T-Shirts
              </Link>
              <Link
                to="/shop"
                search={{ category: "Hoodies" }}
                className="hover:underline"
              >
                Hoodies
              </Link>
              <Link
                to="/shop"
                search={{ category: "Accessories" }}
                className="hover:underline"
              >
                Accessories
              </Link>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5 text-primary-foreground/50">
              Your NOKSHA
            </p>
            <div className="flex flex-col items-start gap-3 text-sm">
              <Link
                to="/account"
                className="inline-flex items-center gap-2 hover:underline"
              >
                Account & orders <ArrowUpRight className="size-3" />
              </Link>
              <Link to="/wishlist" className="hover:underline">
                Saved items
              </Link>
              <Link to="/checkout" className="hover:underline">
                Checkout
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[10px] font-medium tracking-[0.12em] text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 NOKSHA. OWN YOUR LOOK.</p>
          <p>COD AVAILABLE · BKASH / NAGAD PENDING SETUP</p>
        </div>
      </div>
    </footer>
  );
}
