import PageHeader from "@/components/PageHeader";
import PublishingTabs from "@/views/Publishing/components/PublishingTabs";
import { ComposerProvider } from "@/views/Publishing/ComposerContext";

/** Shared shell for the Publishing tabs: title, tab bar, the active tab's page, and the one "Create post" composer. */
export default function PublishingLayout({ children }: LayoutProps<"/publishing">) {
  return (
    <ComposerProvider>
      <div className="flex min-h-[calc(100dvh-5.5rem)] flex-col gap-5">
        <div className="flex flex-col gap-4">
          <PageHeader title="Publishing" subtitle="Plan, schedule and publish posts for every network, and see how they perform." />
          <PublishingTabs />
        </div>
        {children}
      </div>
    </ComposerProvider>
  );
}
