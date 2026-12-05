import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/views/Publishing/components/EmptyState";

export const metadata: Metadata = { title: "Scheduled posts" };

export default function ScheduledPostsPage() {
  return (
    <>
      <PageHeader title="Scheduled posts" subtitle="Everything queued to go out, with its networks, time and status." />
      <EmptyState icon="clock" title="No scheduled posts">
        Posts you schedule will be listed here with their networks, time and status. Scheduling goes live once account connections are ready.
      </EmptyState>
    </>
  );
}
