import { ComposerProvider } from "@/views/Publishing/ComposerContext";

/** Shared by the publishing pages (Create post, Scheduled, Drafts, Analytics): the one "Create post" composer. */
export default function PublishingLayout({ children }: LayoutProps<"/publishing">) {
  return (
    <ComposerProvider>
      <div className="flex min-h-[calc(100dvh-5.5rem)] flex-col gap-5">{children}</div>
    </ComposerProvider>
  );
}
