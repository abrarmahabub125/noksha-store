import { Check, Package, Truck, Clock, MapPin } from "lucide-react";
import {
  orderStageIndex,
  orderStages,
  orderStatusLabel,
} from "@/lib/order-status";

const stageIcons = [Clock, Package, Truck, MapPin];
export function OrderProgress({ status }: { status: string }) {
  const current = orderStageIndex(status);
  return (
    <div className="my-5" aria-label="Order progress">
      <p className="mb-4 text-sm font-semibold">
        Order: {orderStatusLabel(status)}
      </p>
      <ol aria-label="Fulfillment stages" className="space-y-3">
        {orderStages.map((stage, index) => {
          const complete = current > index;
          const active = current === index;
          const Icon = complete ? Check : (stageIcons[index] ?? Clock);
          return (
            <li
              key={stage.value}
              aria-current={active ? "step" : undefined}
              className={`flex items-center gap-3 text-xs ${active || complete ? "text-foreground" : "text-muted-foreground"}`}
            >
              <span
                className={`grid size-8 shrink-0 place-items-center border ${active ? "border-accent bg-accent text-accent-foreground" : complete ? "bg-primary text-primary-foreground" : "bg-background"}`}
              >
                <Icon className="size-4" />
              </span>
              <span className={active ? "font-bold" : "font-medium"}>
                {stage.label}
                <span className="ml-2 text-[10px] font-normal">
                  {complete
                    ? "Completed"
                    : active
                      ? "Current stage"
                      : "Not reached"}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      {current < 0 && (
        <p className="mt-3 text-xs text-muted-foreground">
          This order is outside the active fulfillment stages.
        </p>
      )}
    </div>
  );
}
