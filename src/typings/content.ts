import type { IconName } from "@/components/Icon";

/** Marketing page content shapes. */

export type IPricingPlan = {
  name: string;
  price: string;
  /** e.g. "/ month"; omitted for custom pricing. */
  period?: string;
  summary: string;
  cta: { label: string; href: string };
  featured?: boolean;
};

export type ISecurityPoint = { icon: IconName; title: string; description: string };

export type IAudience = { icon: IconName; title: string; description: string };
