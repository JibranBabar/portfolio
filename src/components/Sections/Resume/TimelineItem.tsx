import { FC, memo } from "react";

import type { TimelineItem as TimelineEntry } from "../../../data/dataDef";

const TimelineItem: FC<{ item: TimelineEntry }> = memo(({ item }) => {
  const { title, date, location, content } = item;
  return (
    <div className="border-b border-neutral-200/80 pb-8 last:border-b-0 last:pb-0 md:text-left">
      <div className="flex flex-col gap-3 text-center md:text-left">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-lg font-bold text-neutral-900 sm:text-xl">
            {title}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-neutral-600 md:justify-start">
            <span className="text-sm font-medium not-italic">{location}</span>
            <span className="text-neutral-300" aria-hidden>
              •
            </span>
            <span className="text-sm tabular-nums text-neutral-600">{date}</span>
          </div>
        </div>
        <div className="prose prose-sm max-w-none text-neutral-700 prose-neutral sm:prose-base">
          {content}
        </div>
      </div>
    </div>
  );
});

TimelineItem.displayName = "TimelineItem";
export default TimelineItem;
