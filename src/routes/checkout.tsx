import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, LockKeyhole } from "lucide-react";
import { useState, type FormEvent } from "react";

import { OrderProgress } from "@/components/order-progress";
import { useStore } from "@/components/store-provider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getProductById } from "@/data/products";
import { calculateShipping, type DeliveryArea } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { placeOrder } from "@/lib/orders.functions";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Secure Checkout — NOKSHA" },
      {
        name: "description",
        content:
          "Checkout with Cash on Delivery and delivery across Bangladesh.",
      },
      { property: "og:title", content: "Secure Checkout — NOKSHA" },
      {
        property: "og:description",
        content: "Confirm your NOKSHA order with Cash on Delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});

type Confirmation = {
  order_number: string;
  total: number;
  phone: string;
  status: string;
};

function CheckoutPage() {
  const { cart, subtotal, clearCart, storeReady } = useStore();
  const [area, setArea] = useState<DeliveryArea>("dhaka");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const queryClient = useQueryClient();
  const submitOrder = useServerFn(placeOrder);
  const mutation = useMutation({
    mutationFn: submitOrder,
    onSuccess: (order) => {
      setConfirmation(order);
      clearCart();
      void queryClient.invalidateQueries({ queryKey: ["orders"] });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  });
  const shipping = calculateShipping(subtotal, area);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({
      data: {
        customerName: String(form.get("customerName") ?? ""),
        email: String(form.get("email") ?? ""),
        phone: String(form.get("phone") ?? ""),
        address: String(form.get("address") ?? ""),
        city: String(form.get("city") ?? ""),
        deliveryArea: area,
        paymentMethod: "cod",
        items: cart,
      },
    });
  }

  if (confirmation)
    return (
      <div className="container-wide flex min-h-[65vh] items-center justify-center py-16">
        <div className="max-w-xl text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent">
            <Check className="size-7" />
          </span>
          <p className="eyebrow mt-8 text-muted-foreground">Order confirmed</p>
          <h1 className="mt-4 font-display text-5xl uppercase tracking-[-0.06em]">
            It’s all yours.
          </h1>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            Your Cash on Delivery order{" "}
            <strong className="text-foreground">
              {confirmation.order_number}
            </strong>{" "}
            is confirmed. Keep your phone and order number handy for tracking.
          </p>
          <div className="mt-6 text-left">
            <OrderProgress status={confirmation.status} />
          </div>
          <p className="mt-4 text-lg font-bold">
            Total: {formatPrice(confirmation.total)}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/account"
              className="bg-primary px-6 py-3 text-xs font-bold text-primary-foreground"
            >
              TRACK ORDER
            </Link>
            <Link to="/shop" className="border px-6 py-3 text-xs font-bold">
              KEEP SHOPPING
            </Link>
          </div>
        </div>
      </div>
    );
  if (!storeReady)
    return (
      <div className="container-wide py-24" role="status">
        Loading your bag…
      </div>
    );
  if (!cart.length)
    return (
      <div className="container-wide py-24 text-center">
        <h1 className="font-display text-4xl uppercase">Your bag is empty.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Add a piece before heading to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-block bg-primary px-6 py-3 text-xs font-bold text-primary-foreground"
        >
          SHOP THE DROP
        </Link>
      </div>
    );

  return (
    <div className="container-wide py-10 md:py-16">
      <p className="eyebrow text-muted-foreground">Secure checkout</p>
      <h1 className="mt-4 font-display text-4xl uppercase tracking-[-0.055em] md:text-6xl">
        Almost yours.
      </h1>
      <form
        onSubmit={submit}
        className="mt-10 grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-16"
      >
        <div>
          <section>
            <h2 className="text-lg font-bold">Delivery details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="customerName">Full name</Label>
                <Input
                  id="customerName"
                  name="customerName"
                  required
                  minLength={2}
                  autoComplete="name"
                  className="mt-2 h-12 rounded-none"
                />
              </div>
              <div>
                <Label htmlFor="phone">Mobile number</Label>
                <Input
                  id="phone"
                  name="phone"
                  required
                  minLength={11}
                  autoComplete="tel"
                  placeholder="01XXXXXXXXX"
                  className="mt-2 h-12 rounded-none"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-2 h-12 rounded-none"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="address">Street address</Label>
                <Textarea
                  id="address"
                  name="address"
                  required
                  minLength={5}
                  autoComplete="street-address"
                  className="mt-2 rounded-none"
                />
              </div>
              <div>
                <Label htmlFor="city">City / District</Label>
                <Input
                  id="city"
                  name="city"
                  required
                  minLength={2}
                  autoComplete="address-level2"
                  className="mt-2 h-12 rounded-none"
                />
              </div>
              <div>
                <Label htmlFor="deliveryArea">Delivery area</Label>
                <Select
                  value={area}
                  onValueChange={(value) => setArea(value as DeliveryArea)}
                >
                  <SelectTrigger
                    id="deliveryArea"
                    className="mt-2 h-12 w-full rounded-none"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dhaka">Inside Dhaka — ৳80</SelectItem>
                    <SelectItem value="outside">
                      Outside Dhaka — ৳150
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>
          <section className="mt-10">
            <h2 className="text-lg font-bold">Payment</h2>
            <div className="mt-5 border bg-secondary/50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">Cash on Delivery</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Pay in cash when your order arrives.
                  </p>
                </div>
                <span className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" />
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 border border-t-0">
              <div className="p-4 opacity-55">
                <p className="font-bold">bKash</p>
                <p className="mt-1 text-[10px]">MERCHANT SETUP NEEDED</p>
              </div>
              <div className="border-l p-4 opacity-55">
                <p className="font-bold">Nagad</p>
                <p className="mt-1 text-[10px]">MERCHANT SETUP NEEDED</p>
              </div>
            </div>
          </section>
        </div>
        <aside className="h-fit border bg-background p-5 lg:sticky lg:top-28">
          <h2 className="font-display text-xl uppercase">Order summary</h2>
          <div className="mt-5 space-y-4">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              return product ? (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="grid grid-cols-[56px_minmax(0,1fr)_auto] gap-3"
                >
                  <img
                    src={product.image}
                    alt=""
                    className="aspect-[4/5] object-cover"
                  />
                  <div className="min-w-0 text-xs">
                    <p className="truncate font-semibold">{product.name}</p>
                    <p className="mt-1 text-muted-foreground">
                      {item.color} / {item.size} / ×{item.quantity}
                    </p>
                  </div>
                  <p className="text-xs font-semibold">
                    {formatPrice(product.price * item.quantity)}
                  </p>
                </div>
              ) : null;
            })}
          </div>
          <div className="mt-6 space-y-3 border-t pt-5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              <span>{shipping ? formatPrice(shipping) : "Free"}</span>
            </div>
            <div className="flex justify-between border-t pt-4 text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(subtotal + shipping)}</span>
            </div>
          </div>
          {mutation.error && (
            <p
              role="alert"
              className="mt-4 border border-destructive p-3 text-xs text-destructive"
            >
              {mutation.error.message}
            </p>
          )}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="mt-6 flex h-14 w-full items-center justify-center gap-3 bg-primary text-xs font-bold text-primary-foreground disabled:opacity-60"
          >
            <LockKeyhole className="size-4" />{" "}
            {mutation.isPending ? "PLACING ORDER…" : "PLACE COD ORDER"}
          </button>
          <p className="mt-3 text-center text-[10px] leading-5 text-muted-foreground">
            Your details are used only to fulfill and track this order.
          </p>
        </aside>
      </form>
    </div>
  );
}
