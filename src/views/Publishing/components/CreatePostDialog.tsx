"use client";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { longDayLabel, type DayKey } from "@/utils/date";
import CreatePostForm from "./CreatePostForm";

/** The composer in a modal. The form mounts fresh on every open, so each post starts clean. */
export default function CreatePostDialog({
  open,
  onOpenChange,
  day,
  today,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  day: DayKey;
  today: DayKey;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Full-screen workspace (1rem margin) so long captions and media have room. */}
      <DialogContent className="h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-none">
        <div className="border-b border-hair px-5 pt-5 pb-4 pr-14 sm:px-8">
          <DialogTitle>Create post</DialogTitle>
          <DialogDescription className="mt-1">
            {day === today ? "Choose where it goes, write it once, and pick when it goes out." : `For ${longDayLabel(day)}.`}
          </DialogDescription>
        </div>
        <CreatePostForm day={day} today={today} />
      </DialogContent>
    </Dialog>
  );
}
