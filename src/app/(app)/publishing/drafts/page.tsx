import type { Metadata } from "next";
import TabEmptyState from "@/views/Publishing/components/TabEmptyState";

export const metadata: Metadata = { title: "Drafts" };

export default function DraftsPage() {
  return (
    <TabEmptyState icon="note" title="No drafts yet">
      Saved drafts will show up here, ready to finish, schedule or send for approval.
    </TabEmptyState>
  );
}
