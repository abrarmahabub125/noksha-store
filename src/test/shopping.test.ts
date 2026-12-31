import { describe, expect, it } from "vitest";
import {
  addCartItem,
  calculateSubtotal,
  calculateShipping,
  cartItemKey,
} from "@/lib/cart";
import { checkoutSchema } from "@/lib/orders-schema";
import { shoppingSchema } from "@/lib/shopping-schema";

const tee = { productId: "NK-TEE-001", size: "L", color: "Bone", quantity: 1 };
describe("Shopping rules", () => {
  it("merges only matching product options and caps quantity at ten", () => {
    const cart = addCartItem([{ ...tee, quantity: 9 }], {
      ...tee,
      quantity: 3,
    });
    expect(cart).toEqual([{ ...tee, quantity: 10 }]);
    expect(addCartItem(cart, { ...tee, size: "M" })).toHaveLength(2);
    expect(cartItemKey(tee)).not.toBe(cartItemKey({ ...tee, size: "M" }));
  });
  it("computes totals from the catalog rather than customer-supplied prices", () => {
    expect(calculateSubtotal([{ ...tee, quantity: 2 }])).toBe(2580);
  });
  it("charges the selected delivery area below the free delivery threshold", () => {
    expect(calculateShipping(1290, "dhaka")).toBe(80);
    expect(calculateShipping(1290, "outside")).toBe(150);
  });
  it("makes delivery free at the advertised threshold and for an empty bag", () => {
    expect(calculateShipping(3000, "dhaka")).toBe(0);
    expect(calculateShipping(3000, "outside")).toBe(0);
    expect(calculateShipping(0, "dhaka")).toBe(0);
  });
  it("rejects invalid saved product options and excessive quantities", () => {
    expect(
      shoppingSchema.safeParse({ cart: [tee], wishlist: [tee.productId] })
        .success,
    ).toBe(true);
    expect(
      shoppingSchema.safeParse({
        cart: [{ ...tee, size: "INVALID" }],
        wishlist: [],
      }).success,
    ).toBe(false);
    expect(
      shoppingSchema.safeParse({
        cart: [{ ...tee, quantity: 11 }],
        wishlist: [],
      }).success,
    ).toBe(false);
  });
  it("allows COD checkout and refuses unavailable mobile payments or an empty bag", () => {
    const checkout = {
      customerName: "Test Customer",
      email: "test@example.com",
      phone: "01700000000",
      address: "Test street 10",
      city: "Dhaka",
      deliveryArea: "dhaka",
      paymentMethod: "cod",
      items: [tee],
    };
    expect(checkoutSchema.safeParse(checkout).success).toBe(true);
    expect(
      checkoutSchema.safeParse({ ...checkout, paymentMethod: "bkash" }).success,
    ).toBe(false);
    expect(checkoutSchema.safeParse({ ...checkout, items: [] }).success).toBe(
      false,
    );
  });
});
