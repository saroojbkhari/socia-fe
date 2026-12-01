"use client";

import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useComposer } from "../ComposerContext";

/** Opens the "Create post" composer (for today). Works on any Publishing tab. */
export default function CreatePostButton({ size }: { size?: "default" | "sm" }) {
  const { openComposer } = useComposer();
  return (
    <Button size={size} onClick={() => openComposer()}>
      <Icon name="plus" size={size === "sm" ? 15 : 16} strokeWidth={2.2} />
      Create post
    </Button>
  );
}
