import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
import AuthRoute from "@/containers/AuthRoute";

/** Signed-in app shell: never indexed. */
export const metadata: Metadata = {
  title: { default: "Publishing", template: "%s | Socia" },
  robots: { index: false, follow: false },
};

/**
 * Two guards: proxy.ts redirects signed-out visitors on the server before this renders, and AuthRoute
 * (wrapping the whole shell, sidebar included) waits for the startup refresh, so nothing from the app shows
 * until the session is confirmed.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <AuthRoute>
      <div className="min-h-dvh bg-surface text-ink lg:flex">
        <Sidebar />
        <main id="main" className="w-full min-w-0 flex-1 px-4 pt-7 pb-20 sm:px-6 lg:px-8 lg:pt-8">
          {children}
        </main>
      </div>
    </AuthRoute>
  );
}
