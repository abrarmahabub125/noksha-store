import { shoppingSchema } from "@/lib/shopping-schema";
import { createServerFn } from "@tanstack/react-start";

export const loadShopping = createServerFn({ method: "POST" }).handler(
  async () => {
    const { shoppingOwner } = await import("@/lib/shopping.server");
    const { supabaseServiceRole } =
      await import("@/integrations/supabase/client.server");
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    setResponseHeader("Cache-Control", "private, no-store");
    const owner = await shoppingOwner();
    const { data, error } = await supabaseServiceRole
      .from("shopping_sessions")
      .select("cart, wishlist")
      .eq("owner_key", owner)
      .maybeSingle();
    if (error)
      throw new Error(
        "Your saved bag could not be loaded. Please reload to try again.",
      );
    const result = shoppingSchema.safeParse(data ?? { cart: [], wishlist: [] });
    return result.success ? result.data : { cart: [], wishlist: [] };
  },
);

export const saveShopping = createServerFn({ method: "POST" })
  .inputValidator((data) => shoppingSchema.parse(data))
  .handler(async ({ data }) => {
    const { shoppingOwner } = await import("@/lib/shopping.server");
    const { supabaseServiceRole } =
      await import("@/integrations/supabase/client.server");
    const { setResponseHeader } = await import("@tanstack/react-start/server");
    setResponseHeader("Cache-Control", "private, no-store");
    const owner = await shoppingOwner();
    const { error } = await supabaseServiceRole
      .from("shopping_sessions")
      .upsert({
        owner_key: owner,
        cart: data.cart,
        wishlist: [...new Set(data.wishlist)],
        updated_at: new Date().toISOString(),
      });
    if (error)
      throw new Error("Your bag changes could not be saved. Please try again.");
    return { saved: true };
  });
