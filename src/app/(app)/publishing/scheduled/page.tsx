import type { Metadata } from "next";
import TabEmptyState from "@/views/Publishing/components/TabEmptyState";

export const metadata: Metadata = { title: "Scheduled posts" };

export default function ScheduledPostsPage() {
  return (
    <TabEmptyState icon="clock" title="No scheduled posts">
      Posts you schedule will be listed here with their networks, time and status. Scheduling goes live once account connections are ready.
    </TabEmptyState>
  );
}
