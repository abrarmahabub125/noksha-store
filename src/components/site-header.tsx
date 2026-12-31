import { Link, useMatch } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";

import { useStore } from "@/components/store-provider";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { audiences } from "@/data/products";

export function SiteHeader() {
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const shopMatch = useMatch({ from: "/shop", shouldThrow: false });
  const activeAudience = shopMatch?.search.audience ?? "All";

  return (
    <>
      <div className="flex min-h-8 items-center justify-between bg-primary px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-primary-foreground md:px-8 md:text-[10px]">
        <span>FREE DELIVERY OVER ৳3,000</span>
        <span className="hidden sm:inline">
          CASH ON DELIVERY · ACROSS BANGLADESH
        </span>
        <span>DHAKA / BD</span>
      </div>
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
        <div className="container-wide grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 md:h-20 md:grid-cols-[1fr_auto_1fr]">
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Main navigation"
          >
            {audiences.map((audience) => (
              <Link
                key={audience}
                to="/shop"
                search={audience === "All" ? {} : { audience }}
                aria-current={
                  shopMatch && activeAudience === audience ? "page" : undefined
                }
                className={`text-sm font-semibold transition-colors hover:text-foreground ${shopMatch && activeAudience === audience ? "underline underline-offset-4" : "text-muted-foreground"}`}
              >
                {audience.toUpperCase()}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="grid size-10 place-items-center md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
          <Link
            to="/"
            className="justify-self-start font-display text-[1.55rem] leading-none tracking-[-0.07em] md:justify-self-center md:text-3xl"
            aria-label="NOKSHA home"
          >
            NOKSHA<span className="text-accent">.</span>
          </Link>
          <div className="flex items-center justify-end gap-0.5 md:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid size-10 place-items-center"
              aria-label="Search products"
            >
              <Search className="size-[18px]" />
            </button>
            <Link
              to="/wishlist"
              className="relative hidden size-10 place-items-center sm:grid"
              aria-label={`Wishlist with ${wishlist.length} items`}
            >
              <Heart className="size-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/account"
              className="hidden size-10 place-items-center sm:grid"
              aria-label="Customer account"
            >
              <UserRound className="size-[18px]" />
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative grid size-10 place-items-center"
              aria-label={`Open bag with ${cartCount} items`}
            >
              <ShoppingBag className="size-[18px]" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0.5 grid size-4 place-items-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          className="flex w-[88vw] max-w-sm flex-col rounded-none p-0"
        >
          <SheetHeader className="border-b p-6 text-left">
            <SheetTitle className="font-display text-3xl tracking-[-0.06em]">
              NOKSHA<span className="text-accent">.</span>
            </SheetTitle>
            <SheetDescription>Made for your own rules.</SheetDescription>
          </SheetHeader>
          <nav className="flex flex-col p-6" aria-label="Mobile navigation">
            {audiences.map((audience) => (
              <Link
                key={audience}
                to="/shop"
                search={audience === "All" ? {} : { audience }}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  shopMatch && activeAudience === audience ? "page" : undefined
                }
                className="border-b py-4 text-lg font-medium"
              >
                {audience}
              </Link>
            ))}
          </nav>
          <div className="mt-auto grid grid-cols-2 border-t">
            <Link
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 border-r py-5 text-xs font-semibold"
            >
              <Heart className="size-4" /> SAVED ({wishlist.length})
            </Link>
            <Link
              to="/account"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-5 text-xs font-semibold"
            >
              <UserRound className="size-4" /> ACCOUNT
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
