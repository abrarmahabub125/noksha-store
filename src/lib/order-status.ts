export const orderStages = [
  { value: "pending", label: "Pending" },
  { value: "under_packaging", label: "Under Packaging" },
  { value: "shipping", label: "Shipping" },
  { value: "ready_to_delivery", label: "Ready to delivery" },
] as const;
export function normalizeOrderStatus(status: string): string {
  if (status === "confirmed") return "pending";
  return status;
}
export function orderStageIndex(status: string): number {
  return orderStages.findIndex(
    (stage) => stage.value === normalizeOrderStatus(status),
  );
}
export function orderStatusLabel(status: string): string {
  return (
    orderStages.find((stage) => stage.value === normalizeOrderStatus(status))
      ?.label ?? status.replace(/_/g, " ")
  );
}
