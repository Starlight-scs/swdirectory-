"use client";

import { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export default function CalendarPanel() {
  const [date, setDate] = useState<Date | undefined>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const today = new Date();
    setDate(today);
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-full w-full" />;
  }

  return (
    <div className="h-full w-full flex flex-col text-white">
      {/* Calendar fills available space */}
      <div className="flex-1 w-full overflow-hidden">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="h-full w-full rounded-md border border-neutral-700 shadow-sm bg-neutral-950 text-white"
        />
      </div>

      {/* Optional footer */}
      {date && (
        <p className="mt-2 text-xs text-neutral-400 text-center truncate">
          {date.toDateString()}
        </p>
      )}
    </div>
  );
}
