import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrderProgress } from "@/components/order-progress";
import { orderStageIndex, orderStatusLabel } from "@/lib/order-status";
import { matchesAudience, products } from "@/data/products";

describe("Audience filters", () => {
  it("shows the full current catalog in All and Mens, with no Womens or Kids products", () => {
    for (const audience of ["All", "Mens"])
      expect(
        products.filter((product) => matchesAudience(product, audience)),
      ).toHaveLength(products.length);
    for (const audience of ["Womens", "Kids"])
      expect(
        products.filter((product) => matchesAudience(product, audience)),
      ).toHaveLength(0);
  });
});
describe("Order fulfillment", () => {
  it.each([
    ["pending", 0, "Pending"],
    ["under_packaging", 1, "Under Packaging"],
    ["shipping", 2, "Shipping"],
    ["ready_to_delivery", 3, "Ready to delivery"],
  ])(
    "shows the saved %s stage without advancing automatically",
    (status, index, label) => {
      expect(orderStageIndex(String(status))).toBe(index);
      expect(orderStatusLabel(String(status))).toBe(label);
      const view = render(<OrderProgress status={String(status)} />);
      const current = screen
        .getByRole("list", { name: "Fulfillment stages" })
        .querySelector('[aria-current="step"]');
      expect(current?.textContent).toContain(label);
      expect(
        view.container.querySelectorAll('[aria-current="step"]'),
      ).toHaveLength(1);
      view.unmount();
    },
  );
  it("shows legacy confirmed orders at Pending and does not mark unknown statuses as fulfilled", () => {
    expect(orderStageIndex("confirmed")).toBe(0);
    expect(orderStageIndex("cancelled")).toBe(-1);
  });
});
