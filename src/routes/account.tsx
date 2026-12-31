import {
  signInWithGoogle,
  signOut,
  useSession,
} from "@/integrations/auth/auth-client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Package, UserRound } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { z } from "zod";

import { OrderProgress } from "@/components/order-progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/format";
import { orderStatusLabel } from "@/lib/order-status";
import { getMyOrders, trackGuestOrder } from "@/lib/orders.functions";

export const Route = createFileRoute("/account")({
  validateSearch: z.object({
    error: z.string().optional(),
    error_description: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Account & Order Tracking — NOKSHA" },
      {
        name: "description",
        content:
          "View your NOKSHA orders, manage your account or track a guest order.",
      },
      { property: "og:title", content: "Account & Order Tracking — NOKSHA" },
      {
        property: "og:description",
        content: "Your orders and delivery updates, all in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

const controlClass =
  "inline-flex min-h-11 items-center justify-center border px-5 text-xs font-bold";
function statusLabel(value: string) {
  return value.replace(/_/g, " ");
}

function SignOutButton({ onSignedOut }: { onSignedOut: () => void }) {
  return (
    <button
      className={controlClass}
      onClick={() => {
        void signOut().then(() => onSignedOut());
      }}
    >
      Sign out
    </button>
  );
}

function GoogleSignInButton({
  onDone,
  onError,
}: {
  onDone: () => void;
  onError: (message: string | null) => void;
}) {
  const [pending, setPending] = useState(false);

  async function signIn() {
    setPending(true);
    onError(null);
    try {
      const error = await signInWithGoogle();
      if (error) {
        onError(error);
        return;
      }
      onDone();
    } catch (error) {
      onError(
        error instanceof Error ? error.message : "Google sign-in failed.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-6 w-full max-w-sm">
      <button
        type="button"
        disabled={pending}
        onClick={() => void signIn()}
        className="h-12 w-full bg-primary text-xs font-bold text-primary-foreground disabled:opacity-60"
      >
        {pending ? "CONNECTING TO GOOGLE…" : "CONTINUE WITH GOOGLE"}
      </button>
    </div>
  );
}

function AccountPage() {
  const { data: session, isPending, error: sessionError } = useSession();
  const search = Route.useSearch();
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);
  const track = useServerFn(trackGuestOrder);
  const tracking = useMutation({ mutationFn: track });

  const sessionUserId = session?.user.id;
  useEffect(() => {
    if (sessionUserId) void router.invalidate();
  }, [router, sessionUserId]);

  function submitTracking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    tracking.mutate({
      data: {
        orderNumber: String(form.get("orderNumber") ?? ""),
        phone: String(form.get("phone") ?? ""),
      },
    });
  }

  return (
    <div className="container-wide py-10 md:py-16">
      <p className="eyebrow text-muted-foreground">Your NOKSHA</p>
      <h1 className="mt-4 font-display text-4xl uppercase tracking-[-0.055em] md:text-6xl">
        Your next chapter.
      </h1>
      {(search.error || authError || sessionError) && (
        <p
          role="alert"
          className="mt-6 border border-destructive p-4 text-sm text-destructive"
        >
          {authError ??
            sessionError ??
            `Sign-in did not complete. ${search.error_description ?? "Please try again."}`}
        </p>
      )}
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section className="min-w-0">
          {isPending ? (
            <p role="status" className="border p-6">
              Checking your account…
            </p>
          ) : session ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-5 border bg-secondary/40 p-6">
                <div className="flex min-w-0 items-center gap-3">
                  <UserRound className="size-6 shrink-0" />
                  <div className="min-w-0">
                    <h2 className="break-words font-bold">
                      {session.user.name ??
                        session.user.email ??
                        "NOKSHA member"}
                    </h2>
                    {session.user.email && (
                      <p className="break-all text-xs text-muted-foreground">
                        {session.user.email}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <SignOutButton onSignedOut={() => void router.invalidate()} />
                </div>
              </div>
              <MyOrders userId={session.user.id} />
            </>
          ) : (
            <div className="border p-6 md:p-8">
              <UserRound className="size-8" />
              <h2 className="mt-5 font-display text-2xl uppercase">
                Your fits. Your account.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
                Sign in with Google to see orders placed with your account.
                Shopping without an account? Track your guest order alongside.
              </p>
              <GoogleSignInButton
                onDone={() => void router.invalidate()}
                onError={setAuthError}
              />
            </div>
          )}
        </section>
        <section className="h-fit border p-6">
          <p className="eyebrow text-muted-foreground">No account needed</p>
          <h2 className="mt-3 font-display text-2xl uppercase">
            Track a guest order
          </h2>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            Enter the order number from your confirmation and the mobile number
            used at checkout.
          </p>
          <form onSubmit={submitTracking} className="mt-6 space-y-4">
            <div>
              <Label htmlFor="orderNumber">Order number</Label>
              <Input
                id="orderNumber"
                name="orderNumber"
                required
                minLength={6}
                maxLength={40}
                placeholder="NK-…"
                className="mt-2 h-12 rounded-none"
              />
            </div>
            <div>
              <Label htmlFor="trackingPhone">Checkout mobile number</Label>
              <Input
                id="trackingPhone"
                name="phone"
                type="tel"
                required
                minLength={11}
                maxLength={20}
                className="mt-2 h-12 rounded-none"
              />
            </div>
            <button
              disabled={tracking.isPending}
              className="h-12 w-full bg-primary text-xs font-bold text-primary-foreground disabled:opacity-60"
            >
              {tracking.isPending ? "TRACKING…" : "TRACK ORDER"}
            </button>
          </form>
          {tracking.error && (
            <p role="alert" className="mt-4 text-sm text-destructive">
              {tracking.error.message}
            </p>
          )}
          {tracking.isSuccess &&
            (tracking.data ? (
              <div role="status" className="mt-5 border-t pt-5">
                <p className="break-all font-bold">
                  {tracking.data.order_number}
                </p>
                <OrderProgress status={tracking.data.status} />
                <p className="mt-1 text-xs capitalize text-muted-foreground">
                  Payment: {statusLabel(tracking.data.payment_status)} · Cash on
                  Delivery
                </p>
                <div className="mt-4 space-y-2">
                  {tracking.data.order_items.map((item, index) => (
                    <p key={index} className="text-xs">
                      {item.product_name} · {item.color} / {item.size} ×{" "}
                      {item.quantity}
                    </p>
                  ))}
                </div>
                <p className="mt-4 font-semibold">
                  Total: {formatPrice(tracking.data.total)}
                </p>
              </div>
            ) : (
              <p role="status" className="mt-4 text-sm">
                No guest order matches those details. Check your order number
                and mobile number.
              </p>
            ))}
        </section>
      </div>
    </div>
  );
}

function MyOrders({ userId }: { userId: string }) {
  const fetchOrders = useServerFn(getMyOrders);
  const orders = useQuery({
    queryKey: ["orders", userId],
    queryFn: () => fetchOrders(),
    retry: false,
  });
  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl uppercase">Your orders</h2>
        <button
          className={controlClass}
          disabled={orders.isFetching}
          onClick={() => void orders.refetch()}
        >
          {orders.isFetching ? "Refreshing…" : "Refresh orders"}
        </button>
      </div>
      {orders.isPending && (
        <p role="status" className="mt-5 text-sm">
          Loading your orders…
        </p>
      )}
      {orders.error && (
        <div role="alert" className="mt-5 border p-5">
          <p className="text-sm">{orders.error.message}</p>
          <button
            onClick={() => void orders.refetch()}
            className={`${controlClass} mt-3`}
          >
            Retry orders
          </button>
        </div>
      )}
      {orders.data?.length === 0 && (
        <div className="mt-5 border p-8 text-center">
          <Package className="mx-auto size-8" />
          <p className="mt-4 font-bold">Your first fit is waiting.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Orders placed while signed in will appear here.
          </p>
          <Link to="/shop" className={`${controlClass} mt-5`}>
            SHOP THE DROP
          </Link>
        </div>
      )}
      <div className="mt-5 space-y-5">
        {orders.data?.map((order) => (
          <article key={order.id} className="border p-5">
            <div className="flex flex-wrap justify-between gap-3 border-b pb-4">
              <div>
                <h3 className="break-all text-sm font-bold">
                  {order.order_number}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString("en-GB", {
                    timeZone: "Asia/Dhaka",
                  })}
                </p>
              </div>
              <span className="h-fit bg-accent px-3 py-1 text-xs font-semibold capitalize">
                {orderStatusLabel(order.status)}
              </span>
            </div>
            <OrderProgress status={order.status} />
            <div className="space-y-4 py-4">
              {order.order_items.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3"
                >
                  <img
                    src={item.product_image}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/5] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{item.product_name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.color} / {item.size} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-xs font-semibold">
                    {formatPrice(item.unit_price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-t pt-4 text-sm">
              <p className="capitalize text-muted-foreground">
                Payment: {statusLabel(order.payment_status)}
              </p>
              <p className="font-bold">Total {formatPrice(order.total)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
