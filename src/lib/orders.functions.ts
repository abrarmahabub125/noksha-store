import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { checkoutSchema, guestTrackingSchema } from "@/lib/orders-schema";

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => checkoutSchema.parse(data))
  .handler(async ({ data }) => {
    const { getRequest, setResponseHeader } =
      await import("@tanstack/react-start/server");
    const { getServerUser } = await import("@/integrations/auth/auth.server");
    const { createOrder } = await import("@/lib/orders.server");
    setResponseHeader("Cache-Control", "private, no-store");
    const user = await getServerUser();
    return createOrder(data, user?.id ?? null);
  });

export const getMyOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    setResponseHeader("Cache-Control", "private, no-store");
    const { listOrdersForUser } = await import("@/lib/orders.server");
    return listOrdersForUser(context.supabase, context.userId);
  });

export const trackGuestOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => guestTrackingSchema.parse(data))
  .handler(async ({ data }) => {
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    const { findGuestOrder } = await import("@/lib/orders.server");
    setResponseHeader("Cache-Control", "private, no-store");
    return findGuestOrder(data.orderNumber, data.phone);
  });
