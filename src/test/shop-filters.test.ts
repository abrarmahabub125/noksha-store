import { describe, expect, it } from "vitest";

import { audiences, categories, products } from "@/data/products";

describe("Shop filters", () => {
  it("keeps audience navigation unchanged while offering clothing and product types", () => {
    expect(audiences).toEqual(["All", "Mens", "Womens", "Kids"]);
    expect(categories).toEqual([
      "T-Shirts",
      "Shirts",
      "Hoodies",
      "Watches",
      "Sunglasses",
      "Wallets",
      "Accessories",
      "Pants",
      "Shoes",
    ]);
  });

  it("includes the expanded product catalog in the new type filters", () => {
    expect(products.length).toBeGreaterThan(8);
    expect(
      products.filter((product) => product.category === "Shirts"),
    ).toHaveLength(3);
    expect(
      products.filter((product) => product.category === "Pants"),
    ).toHaveLength(2);
    expect(
      products.filter((product) => product.category === "Shoes"),
    ).toHaveLength(2);
  });
});
