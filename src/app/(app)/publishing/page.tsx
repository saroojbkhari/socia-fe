import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Publishing from "@/views/Publishing";

export const metadata: Metadata = { title: "Create post" };

export default function CreatePostPage() {
  return (
    <>
      <PageHeader title="Create post" subtitle="Plan posts for every network on the calendar. Pick a day or start a new post." />
      <Publishing />
    </>
  );
}
