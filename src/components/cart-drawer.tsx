import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useStore } from "@/components/store-provider";
import { getProductById } from "@/data/products";
import { calculateShipping, cartItemKey } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    subtotal,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const shipping = calculateShipping(subtotal, "dhaka");
  const remaining = Math.max(0, 3000 - subtotal);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        className="flex w-full max-w-md flex-col gap-0 rounded-none p-0"
        aria-describedby="cart-description"
      >
        <SheetHeader className="border-b p-6 text-left">
          <SheetTitle className="font-display text-2xl uppercase">
            Your bag{" "}
            <span className="font-sans text-sm font-medium text-muted-foreground">
              ({cart.length})
            </span>
          </SheetTitle>
          <SheetDescription id="cart-description">
            Your selected pieces, ready for checkout.
          </SheetDescription>
        </SheetHeader>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="size-10 stroke-1" />
            <h3 className="mt-6 font-display text-2xl uppercase">
              Nothing here. Yet.
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Start with an everyday essential or find your next statement
              piece.
            </p>
            <Link
              to="/shop"
              onClick={() => setCartOpen(false)}
              className="mt-6 inline-flex h-12 items-center gap-3 bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              Explore the collection <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b bg-secondary/60 px-6 py-3 text-center text-xs">
              {remaining > 0 ? (
                <span>
                  Add <strong>{formatPrice(remaining)}</strong> more for free
                  delivery.
                </span>
              ) : (
                <span>
                  <strong>Free delivery unlocked.</strong> Nice one.
                </span>
              )}
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const key = cartItemKey(item);
                return (
                  <div
                    key={key}
                    className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b py-5"
                  >
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      onClick={() => setCartOpen(false)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {item.color} / {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(key)}
                          aria-label={`Remove ${product.name}`}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-end justify-between pt-4">
                        <div className="flex h-8 items-center border">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(key, item.quantity - 1)
                            }
                            className="grid h-full w-8 place-items-center"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-7 text-center text-xs">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(key, item.quantity + 1)
                            }
                            className="grid h-full w-8 place-items-center"
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold">
                          {formatPrice(product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t bg-background p-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dhaka delivery</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between border-t pt-3 text-base font-bold">
                  <span>Total from</span>
                  <span>{formatPrice(subtotal + shipping)}</span>
                </div>
              </div>
              <Link
                to="/checkout"
                onClick={() => setCartOpen(false)}
                className="mt-5 flex h-13 items-center justify-center gap-3 bg-primary px-6 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
              >
                CHECKOUT <ArrowRight className="size-4" />
              </Link>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                Cash on Delivery available across Bangladesh.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
