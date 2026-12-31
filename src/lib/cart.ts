import { getProductById } from "@/data/products";

export type DeliveryArea = "dhaka" | "outside";

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export function cartItemKey(
  item: Pick<CartItem, "productId" | "size" | "color">,
): string {
  return `${item.productId}:${item.size}:${item.color}`;
}

export function addCartItem(items: CartItem[], incoming: CartItem): CartItem[] {
  const key = cartItemKey(incoming);
  const existing = items.find((item) => cartItemKey(item) === key);
  if (existing) {
    return items.map((item) =>
      cartItemKey(item) === key
        ? { ...item, quantity: Math.min(10, item.quantity + incoming.quantity) }
        : item,
    );
  }
  return [
    ...items,
    { ...incoming, quantity: Math.min(10, Math.max(1, incoming.quantity)) },
  ];
}

export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    const product = getProductById(item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
}

export function calculateShipping(
  subtotal: number,
  area: DeliveryArea,
): number {
  if (subtotal === 0 || subtotal >= 3000) return 0;
  return area === "dhaka" ? 80 : 150;
}
