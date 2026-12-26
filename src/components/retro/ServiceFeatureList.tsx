import { Check } from "lucide-react";

export function ServiceFeatureList({
  features,
}: {
  features: readonly string[];
}) {
  return (
    <ul className="mt-6 space-y-3 text-sm leading-relaxed sm:text-base">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.2em] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-black bg-[#FFC400]"
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" />
          </span>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}
