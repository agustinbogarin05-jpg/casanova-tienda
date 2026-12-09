import { cn } from "@/lib/utils";
import { AVAILABILITY, cashPrice, discountPercent, formatInstallment, formatPrice, installmentInfo } from "@/lib/catalog";
import type { Product, Settings } from "@/lib/types";

interface PriceBlockProps {
  product: Product;
  settings: Settings;
  size?: "sm" | "lg";
  showCash?: boolean;
  className?: string;
}

export function PriceBlock({ product, settings, size = "sm", showCash = true, className }: PriceBlockProps) {
  const discount = discountPercent(product);
  const inst = installmentInfo(product, settings);
  const cash = showCash ? cashPrice(product, settings) : null;

  return (
    <div className={cn("space-y-1.5", className)} data-testid={`price-block-${product.id}`}>
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        {product.price == null ? (
          <span className="text-lg font-bold text-brand">Consultar precio</span>
        ) : (
          <span
            data-testid="product-price"
            className={cn("font-bold tracking-tight text-brand tabular-nums", size === "sm" ? "text-lg sm:text-[22px]" : "text-4xl")}
          >
            {formatPrice(product.price)}
          </span>
        )}
        {product.previous_price != null && discount != null && (
          <>
            <span data-testid="product-previous-price" className="text-xs text-ink sm:text-sm tabular-nums line-through decoration-teal">
              {formatPrice(product.previous_price)}
            </span>
            <span className="rounded-md border border-teal px-1.5 py-0.5 text-xs font-bold text-brand">-{discount}%</span>
          </>
        )}
      </div>

      {cash != null && (
        <p data-testid="product-cash-price" className={cn("flex flex-wrap items-baseline gap-x-1.5", size === "sm" ? "text-xs sm:text-sm text-ink" : "text-sm text-ink")}>
          <span>o</span>
          <span className={cn("font-extrabold tracking-tight text-brand tabular-nums", size === "sm" ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl")}>
            {formatPrice(cash)}
          </span>
          <span>pagando en efectivo o transferencia</span>
          <span className="font-semibold text-teal">({settings.cash_discount_percent}% off)</span>
        </p>
      )}

      {inst && (
        <div className="space-y-0.5">
          <p data-testid="product-installments" className={cn("font-semibold text-ink", size === "sm" ? "text-xs sm:text-sm" : "text-base")}>
            {inst.count} cuotas sin interés de {formatInstallment(inst.amount)}
          </p>
          {size === "lg" && settings.installments_conditions && (
            <p className="text-xs leading-relaxed text-ink">{settings.installments_conditions}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function AvailabilityTag({ product, className }: { product: Product; className?: string }) {
  const meta = AVAILABILITY[product.availability];
  return (
    <span data-testid={`availability-${product.id}`} className={cn("inline-flex items-center gap-2 text-sm font-semibold text-ink", className)}>
      <span className={cn("size-2 rounded-full", meta.dot)} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
