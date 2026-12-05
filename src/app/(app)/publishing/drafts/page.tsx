import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/views/Publishing/components/EmptyState";

export const metadata: Metadata = { title: "Drafts" };

export default function DraftsPage() {
  return (
    <>
      <PageHeader title="Drafts" subtitle="Posts you've started but not scheduled yet." />
      <EmptyState icon="note" title="No drafts yet">
        Saved drafts will show up here, ready to finish, schedule or send for approval.
      </EmptyState>
    </>
  );
}
