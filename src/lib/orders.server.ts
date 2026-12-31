import type { SupabaseClient } from "@supabase/supabase-js";

import { getProductById } from "@/data/products";
import { supabaseServiceRole } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";
import { calculateShipping, calculateSubtotal } from "@/lib/cart";
import type { CheckoutInput } from "@/lib/orders-schema";

function normalizePhone(phone: string): string {
  return phone.replace(/[\s-]/g, "");
}

export async function createOrder(input: CheckoutInput, userId: string | null) {
  const items = input.items.map((item) => {
    const product = getProductById(item.productId);
    if (!product)
      throw new Error("A product in your bag is no longer available.");
    if (
      !product.sizes.includes(item.size) ||
      !product.colors.includes(item.color)
    ) {
      throw new Error(
        "A selected option is no longer available. Please review your bag.",
      );
    }
    return item;
  });
  const subtotal = calculateSubtotal(items);
  const shipping = calculateShipping(subtotal, input.deliveryArea);
  const total = subtotal + shipping;
  const orderNumber = `NK-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;

  const { data: order, error } = await supabaseServiceRole
    .from("orders")
    .insert({
      order_number: orderNumber,
      user_id: userId,
      customer_name: input.customerName,
      email: input.email,
      phone: normalizePhone(input.phone),
      address: input.address,
      city: input.city,
      delivery_area: input.deliveryArea,
      payment_method: input.paymentMethod,
      status: "pending",
      subtotal,
      shipping,
      total,
    })
    .select(
      "id, order_number, status, payment_status, subtotal, shipping, total, created_at",
    )
    .single();

  if (error || !order)
    throw new Error("We could not place your order. Please try again.");

  const { error: itemsError } = await supabaseServiceRole
    .from("order_items")
    .insert(
      items.map((item) => {
        const product = getProductById(item.productId);
        if (!product)
          throw new Error("A product in your bag is no longer available.");
        return {
          order_id: order.id,
          product_id: product.id,
          product_name: product.name,
          product_image: product.image,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          unit_price: product.price,
        };
      }),
    );

  if (itemsError) {
    await supabaseServiceRole.from("orders").delete().eq("id", order.id);
    throw new Error("We could not save your order items. Please try again.");
  }

  return { ...order, email: input.email, phone: normalizePhone(input.phone) };
}

export async function listOrdersForUser(
  database: SupabaseClient<Database>,
  userId: string,
) {
  const { data, error } = await database
    .from("orders")
    .select(
      "id, order_number, status, payment_status, subtotal, shipping, total, created_at, order_items(product_id, product_name, product_image, size, color, quantity, unit_price)",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error)
    throw new Error("Your orders could not be loaded. Please try again.");
  return data;
}

export async function findGuestOrder(orderNumber: string, phone: string) {
  const { data, error } = await supabaseServiceRole
    .from("orders")
    .select(
      "order_number, status, payment_status, total, created_at, order_items(product_name, size, color, quantity, unit_price)",
    )
    .eq("order_number", orderNumber.trim().toUpperCase())
    .eq("phone", normalizePhone(phone))
    .is("user_id", null)
    .maybeSingle();
  if (error) throw new Error("Order tracking is temporarily unavailable.");
  return data;
}
