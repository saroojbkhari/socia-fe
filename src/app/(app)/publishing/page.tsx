import type { Metadata } from "next";
import Publishing from "@/views/Publishing";

export const metadata: Metadata = { title: "Publishing" };

export default function PublishingPage() {
  return <Publishing />;
}
