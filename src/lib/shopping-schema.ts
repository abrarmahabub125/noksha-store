import { getProductById } from "@/data/products";
import { z } from "zod";

export const shoppingSchema = z.object({
  cart: z
    .array(
      z
        .object({
          productId: z.string(),
          size: z.string(),
          color: z.string(),
          quantity: z.number().int().min(1).max(10),
        })
        .refine((item) => {
          const product = getProductById(item.productId);
          return (
            !!product &&
            product.sizes.includes(item.size) &&
            product.colors.includes(item.color)
          );
        }, "Please review the selected product options."),
    )
    .max(30),
  wishlist: z
    .array(
      z.string().refine((id) => !!getProductById(id), "Product unavailable"),
    )
    .max(100),
});
