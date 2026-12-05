import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/views/Publishing/components/EmptyState";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader title="Analytics" subtitle="How your published posts perform on each network." />
      <EmptyState icon="chart" title="No analytics yet">
        Reach, engagement and follower growth for your published posts will appear here, using what each network&apos;s API provides, once
        accounts are connected.
      </EmptyState>
    </>
  );
}
