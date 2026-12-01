import type { Metadata } from "next";
import TabEmptyState from "@/views/Publishing/components/TabEmptyState";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <TabEmptyState icon="chart" title="No analytics yet">
      Reach, engagement and follower growth for your published posts will appear here, using what each network&apos;s API provides, once
      accounts are connected.
    </TabEmptyState>
  );
}
